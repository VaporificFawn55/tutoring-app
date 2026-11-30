import { Fragment } from "react";
import { parseLessonText, splitBold } from "@/lib/lessonText";

function withBold(text: string) {
  return splitBold(text).map((run, i) =>
    run.bold ? (
      <strong key={i} className="font-semibold">
        {run.text}
      </strong>
    ) : (
      <Fragment key={i}>{run.text}</Fragment>
    ),
  );
}

/** Renders a lesson text block; see lib/lessonText.ts for the format. */
export function LessonText({ text }: { text: string }) {
  return (
    <div className="space-y-3 text-ink">
      {parseLessonText(text).map((part, i) => {
        if (part.kind === "heading") {
          return part.level === 1 ? (
            <h2 key={i} className="pt-4 text-2xl font-semibold first:pt-0">
              {withBold(part.text)}
            </h2>
          ) : (
            <h3 key={i} className="pt-1 text-lg font-semibold">
              {withBold(part.text)}
            </h3>
          );
        }
        if (part.kind === "sample") {
          return (
            <pre
              key={i}
              className="overflow-x-auto rounded-md border border-border bg-surface px-3 py-2 font-mono text-sm"
            >
              {part.text}
            </pre>
          );
        }
        return (
          <p key={i} className="whitespace-pre-wrap break-words">
            {withBold(part.text)}
          </p>
        );
      })}
    </div>
  );
}
