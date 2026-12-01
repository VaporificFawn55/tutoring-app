// Reads the lesson files in content/lessons/ into the shape the app stores.
//
// File format:
//   title: Math
//   group: Basics          <- heading the topic is listed under
//   summary: One sentence.
//   ---
//   Text. "# " and "## " start headers; see lib/lessonText.ts.
//
//   ```python run      <- code the student can run
//   ```python          <- read-only code (needs input(), or shouldn't be run)
//   ```cheatsheet      <- "code | meaning" lines shown beside the lesson

import { readdir, readFile } from "node:fs/promises";

const LESSONS_DIR = new URL("../content/lessons/", import.meta.url);

export function parseLesson(source) {
  const match = source
    .replace(/\r\n/g, "\n")
    .match(/^title: (.+)\ngroup: (.+)\nsummary: (.+)\n---\n([\s\S]*)$/);
  if (!match) {
    throw new Error('must start with "title:", "group:", "summary:", and "---"');
  }
  const [, title, group, summary, body] = match;

  const blocks = [];
  let cheatSheet;
  let lines = [];
  let fence = null; // null while reading text, else the kind of block we're in

  function flushText() {
    const text = lines.join("\n").replace(/^\n+|\s+$/g, "");
    if (text) blocks.push({ kind: "text", text });
    lines = [];
  }

  for (const line of body.split("\n")) {
    const opening = fence === null && line.match(/^```(python run|python|cheatsheet)\s*$/);
    if (opening) {
      flushText();
      fence = opening[1];
    } else if (fence !== null && line.trim() === "```") {
      if (fence === "cheatsheet") {
        cheatSheet = lines.join("\n").trim();
      } else {
        const runnable = fence === "python run";
        blocks.push({ kind: "code", code: lines.join("\n"), runnable, language: "python" });
      }
      lines = [];
      fence = null;
    } else if (fence === null && line.startsWith("```")) {
      throw new Error(`unsupported code block: ${line}`);
    } else {
      lines.push(line);
    }
  }
  if (fence !== null) throw new Error("a code block is never closed");
  flushText();

  return {
    title: title.trim(),
    group: group.trim(),
    summary: summary.trim(),
    blocks,
    ...(cheatSheet && { cheatSheet }),
  };
}

/** All lessons, in file-name order. */
export async function loadLessons() {
  const files = (await readdir(LESSONS_DIR)).filter((f) => f.endsWith(".md")).sort();
  return Promise.all(
    files.map(async (file) => {
      try {
        return parseLesson(await readFile(new URL(file, LESSONS_DIR), "utf8"));
      } catch (err) {
        throw new Error(`${file}: ${err.message}`);
      }
    }),
  );
}
