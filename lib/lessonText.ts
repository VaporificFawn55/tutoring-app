// A deliberately tiny format for lesson text blocks, so headers and bold work
// without a Markdown library:
//   # Header
//   ## Smaller header
//   **bold words**
//   lines indented 4 spaces are shown as a code-style sample
// Everything else is shown exactly as typed.

import type { LessonBlock } from "./types";

export type LessonTextPart =
  | { kind: "heading"; level: 1 | 2; text: string }
  | { kind: "sample"; text: string }
  | { kind: "text"; text: string };

export function parseLessonText(source: string): LessonTextPart[] {
  const parts: LessonTextPart[] = [];
  let kind: "text" | "sample" = "text";
  let lines: string[] = [];

  function flush() {
    const text = lines.join("\n").trimEnd();
    if (text) parts.push({ kind, text });
    lines = [];
  }

  for (const line of source.replace(/\r\n/g, "\n").split("\n")) {
    const heading = line.match(/^(#{1,2}) +(\S.*)$/);
    if (heading) {
      flush();
      parts.push({
        kind: "heading",
        level: heading[1] === "#" ? 1 : 2,
        text: heading[2].trimEnd(),
      });
    } else if (!line.trim()) {
      flush();
    } else {
      const lineKind = line.startsWith("    ") ? "sample" : "text";
      if (lineKind !== kind) {
        flush();
        kind = lineKind;
      }
      lines.push(lineKind === "sample" ? line.slice(4) : line);
    }
  }
  flush();
  return parts;
}

// The asterisks must hug the words and not touch other code, so Python's power
// operator (2 ** 3, x**2 + y**2) is left alone.
const BOLD = /(?<![\w)\]])\*\*(?=[^\s*])([^\n]*?[^\s*])\*\*(?![\w(])/;

/** Splits text into plain and bold runs. */
export function splitBold(text: string): { bold: boolean; text: string }[] {
  // split() with a capture group alternates: plain, bold, plain, ...
  return text
    .split(BOLD)
    .map((run, i) => ({ bold: i % 2 === 1, text: run }))
    .filter((run) => run.text);
}

export type LessonSection = { id: string; title: string };

export const headingId = (block: number, part: number) =>
  `section-${block}-${part}`;

/** The "# " headers of a lesson, for the "On this page" list. */
export function lessonSections(blocks: LessonBlock[]): LessonSection[] {
  return blocks.flatMap((block, b) =>
    block.kind !== "text"
      ? []
      : parseLessonText(block.text).flatMap((part, p) =>
          part.kind === "heading" && part.level === 1
            ? [
                {
                  id: headingId(b, p),
                  title: splitBold(part.text).map((run) => run.text).join(""),
                },
              ]
            : [],
        ),
  );
}

export type CheatSheetItem = { code: string; meaning: string };

/** A cheat sheet is typed one item per line, as "code | meaning". */
export function parseCheatSheet(source: string | undefined): CheatSheetItem[] {
  return (source ?? "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const bar = line.lastIndexOf("|");
      return bar === -1
        ? { code: "", meaning: line }
        : { code: line.slice(0, bar).trim(), meaning: line.slice(bar + 1).trim() };
    });
}
