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
  let lines = [];
  let runnable = null; // null while reading text, true/false inside a code block

  function flushText() {
    const text = lines.join("\n").replace(/^\n+|\s+$/g, "");
    if (text) blocks.push({ kind: "text", text });
    lines = [];
  }

  for (const line of body.split("\n")) {
    const opening = runnable === null && line.match(/^```python( run)?\s*$/);
    if (opening) {
      flushText();
      runnable = Boolean(opening[1]);
    } else if (runnable !== null && line.trim() === "```") {
      blocks.push({ kind: "code", code: lines.join("\n"), runnable, language: "python" });
      lines = [];
      runnable = null;
    } else if (runnable === null && line.startsWith("```")) {
      throw new Error(`unsupported code block: ${line}`);
    } else {
      lines.push(line);
    }
  }
  if (runnable !== null) throw new Error("a code block is never closed");
  flushText();

  return { title: title.trim(), group: group.trim(), summary: summary.trim(), blocks };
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
