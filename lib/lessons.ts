import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "./firebase";
import type { Lesson, LessonBlock } from "./types";

function sortByOrder(lessons: Lesson[]): Lesson[] {
  return lessons.slice().sort((a, b) => a.order - b.order);
}

// No `orderBy` combined with the equality filter below — that pairing needs a
// composite index. Sort client-side instead (same trick as the student
// assignments dashboard).
export async function getPublishedLessons(): Promise<Lesson[]> {
  const snap = await getDocs(
    query(collection(db, "lessons"), where("published", "==", true))
  );
  return sortByOrder(
    snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Lesson)
  );
}

export async function getAllLessons(): Promise<Lesson[]> {
  const snap = await getDocs(collection(db, "lessons"));
  return sortByOrder(
    snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Lesson)
  );
}

export const UNGROUPED = "Other";

export type LessonGroup = { name: string; lessons: Lesson[] };

/** Buckets already-sorted lessons by group. Groups appear in the order of their
 * first lesson; lessons without a group come last, under "Other". */
export function groupLessons(lessons: Lesson[]): LessonGroup[] {
  const groups = new Map<string, Lesson[]>();
  const ungrouped: Lesson[] = [];

  for (const lesson of lessons) {
    const name = lesson.group?.trim();
    if (!name) ungrouped.push(lesson);
    else groups.set(name, [...(groups.get(name) ?? []), lesson]);
  }
  if (ungrouped.length) {
    groups.set(UNGROUPED, [...(groups.get(UNGROUPED) ?? []), ...ungrouped]);
  }

  return [...groups].map(([name, members]) => ({ name, lessons: members }));
}

/** Lessons whose title, group, or summary contains the search words. */
export function searchLessons(lessons: Lesson[], query: string): Lesson[] {
  const wanted = query.trim().toLowerCase();
  if (!wanted) return lessons;
  return lessons.filter((l) =>
    [l.title, l.group, l.summary].some((v) => v?.toLowerCase().includes(wanted)),
  );
}

export function newTextBlock(): LessonBlock {
  return { kind: "text", text: "" };
}

export function newCodeBlock(): LessonBlock {
  return { kind: "code", code: "", runnable: true, language: "python" };
}

export function moveBlock(
  blocks: LessonBlock[],
  index: number,
  direction: -1 | 1
): LessonBlock[] {
  const target = index + direction;
  if (target < 0 || target >= blocks.length) return blocks;
  const next = blocks.slice();
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}
