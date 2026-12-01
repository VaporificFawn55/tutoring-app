"use client";

import { useEffect, useState } from "react";
import { PythonEditor } from "@/components/code/PythonEditor";
import { Button } from "@/components/ui/Button";
import { getPythonRunner } from "@/lib/python/runner";
import { usePythonRunner } from "@/lib/python/usePythonRunner";

const BOX = "overflow-hidden rounded-lg border border-border";

/** A code sample in a lesson, with a Run bar underneath when it can be run. */
export function LessonCode({
  code,
  runnable,
}: {
  code: string;
  runnable: boolean;
}) {
  if (runnable) return <RunnableCode initialCode={code} />;

  return (
    <div className={`${BOX} bg-canvas p-2`}>
      <PythonEditor value={code} readOnly plain minHeight="0" />
    </div>
  );
}

/** Students can edit the code; output appears beside the Run button. */
function RunnableCode({ initialCode }: { initialCode: string }) {
  const [code, setCode] = useState(initialCode);
  const { status, stdout, stderr, lastResult, running, run, stop, reset } =
    usePythonRunner();

  // Warm the worker as soon as a code box mounts.
  useEffect(() => {
    getPythonRunner().preload();
  }, []);

  const silent = lastResult !== null && !stdout && !stderr;

  return (
    <div className={BOX}>
      <div className="bg-canvas p-2">
        <PythonEditor value={code} onChange={setCode} plain minHeight="0" />
      </div>
      <div className="flex items-start gap-3 border-t border-border bg-code-bg p-2.5">
        {running ? (
          <Button size="sm" variant="danger" onClick={stop}>
            Stop
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={() => run(code)}
            loading={status === "loading"}
            loadingLabel="Loading Python…"
          >
            Run
          </Button>
        )}
        <pre
          aria-live="polite"
          className="max-h-80 min-w-0 flex-1 self-center overflow-auto whitespace-pre-wrap break-words font-mono text-sm text-code-fg"
        >
          {stdout}
          {stderr && <span className="text-red-300">{stderr}</span>}
          {silent && <span className="text-ink-subtle">(no output)</span>}
        </pre>
        {code !== initialCode && (
          <button
            type="button"
            disabled={running}
            onClick={() => {
              setCode(initialCode);
              reset();
            }}
            className="self-center text-xs text-code-fg underline disabled:opacity-50"
          >
            Reset code
          </button>
        )}
      </div>
    </div>
  );
}
