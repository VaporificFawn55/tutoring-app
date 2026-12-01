import { describe, test, expect } from "vitest";
import {
  headingId,
  lessonSections,
  parseCheatSheet,
  parseLessonText,
  splitBold,
} from "./lessonText";

describe("parseLessonText", () => {
  test("separates headers from the text under them", () => {
    expect(parseLessonText("# Math\nAdd things.\n## Watch out\n• one\n• two")).toEqual([
      { kind: "heading", level: 1, text: "Math" },
      { kind: "text", text: "Add things." },
      { kind: "heading", level: 2, text: "Watch out" },
      { kind: "text", text: "• one\n• two" },
    ]);
  });

  test("a # without a space, or three of them, is ordinary text", () => {
    expect(parseLessonText("#1 rule\n### deep")).toEqual([
      { kind: "text", text: "#1 rule\n### deep" },
    ]);
  });

  test("indented lines become a sample and keep their own indentation", () => {
    expect(parseLessonText("Type:\n\n    repeat:\n        ask\nDone")).toEqual([
      { kind: "text", text: "Type:" },
      { kind: "sample", text: "repeat:\n    ask" },
      { kind: "text", text: "Done" },
    ]);
  });

  test("an indented # is a code comment, not a header", () => {
    expect(parseLessonText("    # note")).toEqual([{ kind: "sample", text: "# note" }]);
  });

  test("plain text from before this format is unchanged", () => {
    expect(parseLessonText("Line one\r\nLine two")).toEqual([
      { kind: "text", text: "Line one\nLine two" },
    ]);
  });
});

describe("splitBold", () => {
  test("marks the words between double asterisks", () => {
    expect(splitBold("a **big** deal, **very big**.")).toEqual([
      { bold: false, text: "a " },
      { bold: true, text: "big" },
      { bold: false, text: " deal, " },
      { bold: true, text: "very big" },
      { bold: false, text: "." },
    ]);
  });

  test.each([
    "• ** raises to a power",
    "2 ** 3 and 5 ** 2",
    "x**2 + y**2",
    "(a)**2 + (b)**2",
  ])("leaves Python's power operator alone: %s", (text) => {
    expect(splitBold(text)).toEqual([{ bold: false, text }]);
  });
});

describe("lessonSections", () => {
  test("lists only # headers, with ids that match what is rendered", () => {
    const sections = lessonSections([
      { kind: "text", text: "# Math\nwords\n## Smaller" },
      { kind: "code", code: "# not a header", runnable: true, language: "python" },
      { kind: "text", text: "intro\n# **Bold** one" },
    ]);
    expect(sections).toEqual([
      { id: headingId(0, 0), title: "Math" },
      { id: headingId(2, 1), title: "Bold one" },
    ]);
  });
});

describe("parseCheatSheet", () => {
  test("splits each line at the last bar and skips blank lines", () => {
    expect(parseCheatSheet("// | whole groups\n\n a | b | either \r\nTip only")).toEqual([
      { code: "//", meaning: "whole groups" },
      { code: "a | b", meaning: "either" },
      { code: "", meaning: "Tip only" },
    ]);
  });

  test("is empty when a lesson has none", () => {
    expect(parseCheatSheet(undefined)).toEqual([]);
  });
});
