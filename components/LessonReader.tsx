"use client";

import Link from "next/link";
import { LessonCode } from "@/components/LessonCode";
import { CheatSheet, OnThisPage } from "@/components/LessonHelpers";
import { LessonText } from "@/components/LessonText";
import { TopicSidebar } from "@/components/TopicSidebar";
import { groupLessons } from "@/lib/lessons";
import { lessonSections, parseCheatSheet } from "@/lib/lessonText";
import type { Lesson } from "@/lib/types";

const STEP_LINK = "flex min-h-11 items-center rounded-lg border px-4 text-sm";

/** A lesson with the topic menu on the left and its helpers on the right. */
export function LessonReader({
  lesson,
  lessons,
}: {
  lesson: Lesson;
  lessons: Lesson[];
}) {
  // Previous / next follow the order shown in the topic menu.
  const ordered = groupLessons(lessons).flatMap((g) => g.lessons);
  const index = ordered.findIndex((l) => l.id === lesson.id);
  const previous = ordered[index - 1];
  const next = ordered[index + 1];
  const group = lesson.group?.trim();

  return (
    <div className="mx-auto grid max-w-[96rem] items-start gap-6 lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)_16rem]">
      <TopicSidebar lessons={lessons} currentId={lesson.id} />

      <article className="min-w-0 rounded-2xl border border-border bg-surface p-5 sm:p-8">
        {group && <p className="text-sm text-ink-muted">{group}</p>}
        <h1 className="mb-6 mt-1 text-4xl font-bold text-ink">{lesson.title}</h1>

        <div className="space-y-6">
          {lesson.blocks.map((block, i) =>
            block.kind === "text" ? (
              <LessonText key={i} text={block.text} blockIndex={i} />
            ) : (
              <LessonCode key={i} code={block.code} runnable={block.runnable} />
            ),
          )}
        </div>

        <nav
          aria-label="Previous and next topic"
          className="mt-10 flex flex-wrap justify-between gap-3 border-t border-border pt-5"
        >
          {previous ? (
            <Link
              href={`/student/lessons/${previous.id}`}
              className={`${STEP_LINK} border-border text-ink hover:border-brand`}
            >
              Back: {previous.title}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/student/lessons/${next.id}`}
              className={`${STEP_LINK} border-brand bg-brand font-semibold text-canvas hover:bg-brand-hover`}
            >
              Next: {next.title}
            </Link>
          )}
        </nav>
      </article>

      {/* Below the lesson until the screen is wide enough for a third column. */}
      <aside
        aria-label="Lesson helpers"
        className="space-y-6 lg:col-start-2 xl:sticky xl:top-6 xl:col-start-auto xl:max-h-[calc(100vh-3rem)] xl:overflow-y-auto"
      >
        <OnThisPage sections={lessonSections(lesson.blocks)} />
        <CheatSheet items={parseCheatSheet(lesson.cheatSheet)} />
      </aside>
    </div>
  );
}
