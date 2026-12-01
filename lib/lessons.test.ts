import { describe, test, expect } from "vitest";
import { groupLessons, searchLessons } from "./lessons";
import type { Lesson } from "./types";

const lesson = (title: string, group?: string) => ({ title, group }) as Lesson;

const summarize = (lessons: Lesson[]) =>
  groupLessons(lessons).map((g) => [g.name, g.lessons.map((l) => l.title)]);

describe("groupLessons", () => {
  test("keeps group and lesson order, and gathers a group's stragglers", () => {
    expect(
      summarize([
        lesson("print()", "Basics"),
        lesson("while", "Loops"),
        lesson("Math", "Basics "),
      ]),
    ).toEqual([
      ["Basics", ["print()", "Math"]],
      ["Loops", ["while"]],
    ]);
  });

  test("puts lessons without a group last, under Other", () => {
    expect(
      summarize([lesson("a"), lesson("b", "Basics"), lesson("c", "  ")]),
    ).toEqual([
      ["Basics", ["b"]],
      ["Other", ["a", "c"]],
    ]);
  });

  test("returns nothing for no lessons", () => {
    expect(groupLessons([])).toEqual([]);
  });
});

describe("searchLessons", () => {
  const all = [lesson("while Loops", "Loops"), lesson("Math", "Basics")];
  const titles = (q: string) => searchLessons(all, q).map((l) => l.title);

  test("matches title or group, ignoring case and outer spaces", () => {
    expect(titles("  MATH ")).toEqual(["Math"]);
    expect(titles("loops")).toEqual(["while Loops"]);
    expect(titles("basics")).toEqual(["Math"]);
  });

  test("returns everything for a blank search, nothing for no match", () => {
    expect(titles("  ")).toEqual(["while Loops", "Math"]);
    expect(titles("zebra")).toEqual([]);
  });
});
