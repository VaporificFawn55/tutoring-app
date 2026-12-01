"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  collection,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  writeBatch,
  increment,
  doc,
  query,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/contexts/AuthContext";
import { getScoreSummary, ScoreSummary } from "@/lib/scoring";
import { isAutoGradable, gradeCodeExercise, normalizeOutput } from "@/lib/questions";
import type { Attempt, Question, Submission } from "@/lib/types";
import type { RunResult } from "@/lib/python/protocol";
import { CodeRunner } from "@/components/code/CodeRunner";
import { OutputPanel } from "@/components/code/OutputPanel";
import { PythonEditor } from "@/components/code/PythonEditor";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Input } from "@/components/ui/Input";
import { LoadingState } from "@/components/ui/LoadingState";
import { PageHeader } from "@/components/ui/PageHeader";
import { Textarea } from "@/components/ui/Textarea";

type Feedback = "idle" | "correct" | "incorrect" | "submitted";

function grade(q: Question, answer: string): boolean | null {
  if (q.type === "free_text" || q.type === "code_exercise") return null;
  if (q.type === "multiple_choice")
    return Number(answer) === (q.correctIndex ?? -1);
  // normalizeOutput handles multi-line answers (e.g. ASCII art) robustly —
  // CRLF normalization, trailing-space-per-line and trailing-blank-line trim.
  return (
    normalizeOutput(answer).toLowerCase() ===
    normalizeOutput(q.correctAnswer ?? "").toLowerCase()
  );
}

function markCompleted(subId: string) {
  return updateDoc(doc(db, "submissions", subId), {
    status: "completed",
    completedAt: serverTimestamp(),
  });
}

export default function AssignmentRunnerPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const { user, role } = useAuth();

  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [doneIds, setDoneIds] = useState<Set<string>>(new Set());
  // The attempt that counted (correct, or submitted for manual review) per
  // question — lets the student navigate back and see what they submitted.
  const [attemptByQuestion, setAttemptByQuestion] = useState<
    Record<string, Attempt>
  >({});
  const [autoScore, setAutoScore] = useState(0);
  const [totalAutoGradable, setTotalAutoGradable] = useState(0);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>("idle");
  const [answer, setAnswer] = useState("");
  const [selectedChoice, setSelectedChoice] = useState(0);
  // Questions whose last answer the server refused, with the code that was sent.
  const [failedSaves, setFailedSaves] = useState<Record<string, string>>({});
  const [finalScore, setFinalScore] = useState<ScoreSummary | null>(null);

  // code_exercise working state (reset per question)
  const [code, setCode] = useState("");
  const [runCount, setRunCount] = useState(0);
  const [lastRun, setLastRun] = useState<
    { stdout: string; stderr: string; durationMs: number } | null
  >(null);
  const [rerun, setRerun] = useState(false);

  // Answers the server hasn't confirmed yet.
  const unconfirmed = useRef(new Set<Promise<void>>());

  // Set once the runner finishes loading and again on every navigation.
  const questionStartTime = useRef(0);
  const subId = user ? `${user.uid}_${id}` : "";

  useEffect(() => {
    if (!user) return;
    // The interactive runner writes to Firestore on mount (creates the
    // submission doc) and on every submit. A previewing teacher must never
    // trigger that on the real student's behalf — send them to the
    // read-only review page instead.
    if (role === "teacher") {
      router.replace(`/student/assignments/${id}/review`);
      return;
    }
    async function load() {
      let assignmentSnap;
      try {
        assignmentSnap = await getDoc(doc(db, "assignments", id));
      } catch {
        router.replace("/student");
        return;
      }
      if (!assignmentSnap.exists() || assignmentSnap.data().published !== true) {
        router.replace("/student");
        return;
      }

      const qSnap = await getDocs(
        query(
          collection(db, "assignments", id, "questions"),
          orderBy("order")
        )
      );
      const qs = qSnap.docs.map(
        (d) => ({ id: d.id, ...d.data() }) as Question
      );
      const autoGradable = qs.filter(isAutoGradable).length;

      const subRef = doc(db, "submissions", subId);
      const subSnap = await getDoc(subRef);
      if (!subSnap.exists()) {
        await setDoc(subRef, {
          studentUid: user!.uid,
          assignmentId: id,
          status: "in_progress",
          autoScore: 0,
          totalAutoGradable: autoGradable,
          startedAt: serverTimestamp(),
        });
      }

      const attSnap = await getDocs(
        collection(db, "submissions", subId, "attempts")
      );
      const done = new Set<string>();
      const counted: Record<string, Attempt> = {};
      attSnap.docs.forEach((d) => {
        const data = { id: d.id, ...d.data() } as Attempt;
        if (data.isCorrect === true || data.isCorrect === null) {
          done.add(data.questionId);
          const existing = counted[data.questionId];
          if (
            !existing ||
            (data.createdAt?.toMillis?.() ?? 0) >=
              (existing.createdAt?.toMillis?.() ?? 0)
          ) {
            counted[data.questionId] = data;
          }
        }
      });

      const existingSub = subSnap.exists()
        ? (subSnap.data() as Omit<Submission, "id">)
        : null;
      const resumeScore = existingSub?.autoScore ?? 0;

      // Every answer is saved but the submission was never marked completed
      // (the tab closed first, for example), so finish it now.
      if (
        existingSub?.status === "in_progress" &&
        !attSnap.metadata.hasPendingWrites &&
        qs.length > 0 &&
        qs.every((q) => done.has(q.id))
      ) {
        markCompleted(subId).catch(console.error);
      }

      setQuestions(qs);
      setTotalAutoGradable(autoGradable);
      setDoneIds(done);
      setAttemptByQuestion(counted);
      setAutoScore(resumeScore);

      const firstUndone = qs.findIndex((q) => !done.has(q.id));
      const startIdx = firstUndone === -1 ? 0 : firstUndone;
      setCurrentIdx(startIdx);
      setCode(qs[startIdx]?.starterCode ?? "");
      setLoading(false);
      questionStartTime.current = Date.now();
    }
    load();
  }, [user, role, id, subId, router]);

  const allDone = !loading && doneIds.size === questions.length && questions.length > 0;

  useEffect(() => {
    if (!allDone || !user) return;
    getScoreSummary(id, user.uid).then(setFinalScore);
  }, [allDone, user, id]);

  function handleCodeRun(result: RunResult) {
    // A timeout / Stop isn't a real run for gating purposes.
    if (result.timedOut || result.stopped) return;
    setRunCount((c) => c + 1);
    setLastRun({
      stdout: result.stdout,
      stderr: result.stderr,
      durationMs: result.durationMs,
    });
  }

  // Free navigation — lets the student flip through questions without
  // answering them. Landing on a question that already has a counted
  // attempt shows it read-only; landing on an unanswered one resets to a
  // blank slate.
  function goTo(target: number) {
    if (target < 0 || target >= questions.length) return;
    const q = questions[target];
    const prior = attemptByQuestion[q.id];

    setCurrentIdx(target);
    setRerun(false);

    if (prior) {
      setFeedback(prior.isCorrect === null ? "submitted" : "correct");
      setAnswer(prior.answer ?? "");
      setSelectedChoice(Number(prior.answer) || 0);
      setCode(prior.code ?? prior.answer ?? "");
      setRunCount(prior.runCount ?? 1);
      setLastRun({
        stdout: prior.stdout ?? "",
        stderr: prior.stderr ?? "",
        durationMs: prior.durationMs ?? 0,
      });
    } else {
      setFeedback("idle");
      setAnswer("");
      setSelectedChoice(0);
      setCode(failedSaves[q.id] ?? q.starterCode ?? "");
      setRunCount(0);
      setLastRun(null);
    }
    questionStartTime.current = Date.now();
  }

  // Doesn't wait for the server. Firestore applies the write to its local cache
  // at once and sends it in the background, so the result shows immediately.
  function handleSubmit() {
    if (!user || feedback !== "idle") return;
    const question = questions[currentIdx];
    if (question.type === "code_exercise" && runCount === 0) return;

    const timeSpentMs = Date.now() - questionStartTime.current;

    let answerValue: string;
    let isCorrect: boolean | null;
    let extra: Record<string, unknown> = {};

    if (question.type === "multiple_choice") {
      answerValue = String(selectedChoice);
      isCorrect = grade(question, answerValue);
    } else if (question.type === "code_exercise") {
      answerValue = code;
      const stdout = lastRun?.stdout ?? "";
      isCorrect = gradeCodeExercise(question, stdout);
      extra = {
        code,
        stdout,
        stderr: lastRun?.stderr ?? "",
        runCount,
        ...(lastRun ? { durationMs: lastRun.durationMs } : {}),
      };
    } else {
      answerValue = answer;
      isCorrect = grade(question, answerValue);
    }

    // Correct, or waiting for manual review: either way the question is done.
    const counted = isCorrect !== false;
    const scored = counted && isAutoGradable(question);
    const subRef = doc(db, "submissions", subId);
    const attemptRef = doc(collection(subRef, "attempts"));
    const attempt = {
      questionId: question.id,
      answer: answerValue,
      isCorrect,
      gradedManually: null,
      timeSpentMs,
      ...extra,
    };

    // One batch, so the answer and the score are saved or refused together.
    const batch = writeBatch(db);
    batch.set(attemptRef, { ...attempt, createdAt: serverTimestamp() });
    if (scored) batch.update(subRef, { autoScore: increment(1) });
    const saved = batch.commit();
    unconfirmed.current.add(saved);

    setFailedSaves((prev) => {
      const next = { ...prev };
      delete next[question.id];
      return next;
    });
    setFeedback(
      isCorrect === null ? "submitted" : isCorrect ? "correct" : "incorrect"
    );

    saved.then(
      () => unconfirmed.current.delete(saved),
      (error) => {
        console.error("Answer didn't save", error);
        unconfirmed.current.delete(saved);
        setFailedSaves((prev) => ({ ...prev, [question.id]: code }));
        if (!counted) return;

        // Undo what was shown, and return to the question with what the
        // student entered so they can submit it again.
        setDoneIds((prev) => {
          const next = new Set(prev);
          next.delete(question.id);
          return next;
        });
        setAttemptByQuestion((prev) => {
          const next = { ...prev };
          delete next[question.id];
          return next;
        });
        if (scored) setAutoScore((score) => score - 1);
        setCurrentIdx(currentIdx);
        setFeedback("idle");
        setAnswer(answer);
        setSelectedChoice(selectedChoice);
        setCode(code);
        setRunCount(runCount);
        setLastRun(lastRun);
        setRerun(false);
      }
    );

    if (!counted) return;

    setAttemptByQuestion((prev) => ({
      ...prev,
      [question.id]: {
        ...attempt,
        id: attemptRef.id,
        createdAt: Timestamp.now(),
      } as Attempt,
    }));

    const newDone = new Set(doneIds).add(question.id);
    setDoneIds(newDone);
    if (scored) setAutoScore((score) => score + 1);

    if (newDone.size === questions.length) {
      // Wait until every answer is confirmed: a completed submission rejects
      // new attempts, so a refused answer could never be sent again.
      Promise.all(unconfirmed.current).then(
        () => markCompleted(subId).catch(console.error),
        () => {} // The refused answer is handled above.
      );
    }
  }

  if (loading)
    return (
      <Container width="wide">
        <LoadingState />
      </Container>
    );

  if (allDone) {
    return (
      <Container width="wide">
        <PageHeader
          title="Assignment complete"
          backHref="/student"
          backLabel="Assignments"
        />
        <Card padding="lg" className="border-success bg-success-soft text-center">
          <p className="text-lg font-semibold text-success">
            Assignment complete
          </p>
          <p className="mt-2 text-ink">
            Auto score: {autoScore}/{totalAutoGradable}
          </p>
          {finalScore && finalScore.total > finalScore.totalAutoGradable && (
            <p className="mt-1 text-ink">
              Overall score: {finalScore.achieved}/{finalScore.total}
            </p>
          )}
          <div className="mt-6 flex justify-center gap-3">
            <Button
              variant="secondary"
              onClick={() => router.push(`/student/assignments/${id}/review`)}
            >
              View your answers
            </Button>
            <Button onClick={() => router.push("/student")}>
              ← Back to assignments
            </Button>
          </div>
        </Card>
      </Container>
    );
  }

  const question = questions[currentIdx];
  const isCodingQuestion = question.type === "code_exercise";
  const inputDisabled = feedback !== "idle";
  const codeLocked = feedback === "correct" || feedback === "submitted";

  return (
    <Container width={isCodingQuestion ? "workspace" : "wide"}>
      <PageHeader
        title={`Question ${currentIdx + 1} of ${questions.length}`}
        backHref="/student"
        backLabel="Assignments"
        actions={
          <>
            <Button
              size="sm"
              variant="ghost"
              disabled={currentIdx === 0}
              onClick={() => goTo(currentIdx - 1)}
            >
              ← Previous
            </Button>
            <Button
              size="sm"
              variant="ghost"
              disabled={currentIdx === questions.length - 1}
              onClick={() => goTo(currentIdx + 1)}
            >
              Next →
            </Button>
          </>
        }
      />

      <div className={isCodingQuestion ? "grid items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : undefined}>
        {isCodingQuestion && (
          <Card as="section" padding="none" aria-labelledby="question-prompt-heading" className="min-w-0 overflow-hidden lg:sticky lg:top-6">
            <h2 id="question-prompt-heading" className="border-b border-border bg-canvas px-5 py-3 text-sm font-semibold text-ink">
              Question
            </h2>
            <p className="whitespace-pre-wrap wrap-anywhere px-5 py-4 text-ink lg:max-h-[70vh] lg:overflow-auto">
              {question.prompt}
            </p>
          </Card>
        )}

        <Card padding="lg" className="min-w-0 space-y-4">
          {isCodingQuestion ? (
            <h2 className="text-sm font-semibold text-ink">Python editor</h2>
          ) : (
            <p className="whitespace-pre-wrap font-medium text-ink">
              {question.prompt}
            </p>
          )}

          {/* Code display */}
          {question.type === "type_output" || question.type === "fill_blank" ? (
            <pre className="whitespace-pre-wrap rounded bg-canvas p-3 font-mono text-sm text-ink">
              {question.code}
            </pre>
          ) : question.type === "fake_compiler" ? (
            <pre className="whitespace-pre-wrap rounded bg-code-bg p-3 font-mono text-sm text-code-fg">
              {question.code}
            </pre>
          ) : null}

          {/* Answer input */}
          {isCodingQuestion ? (
            codeLocked ? (
              <div className="space-y-2">
                <PythonEditor value={code} readOnly />
                <OutputPanel
                  stdout={lastRun?.stdout ?? ""}
                  stderr={lastRun?.stderr ?? ""}
                  status="idle"
                />
                {rerun ? (
                  <CodeRunner
                    key={`rerun-${question.id}`}
                    initialCode={code}
                    stdin={question.stdinInput}
                    showStdin={false}
                    readOnly
                    autoRun
                  />
                ) : (
                  <Button size="sm" variant="ghost" onClick={() => setRerun(true)}>
                    Re-run
                  </Button>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <CodeRunner
                  key={question.id}
                  initialCode={
                    failedSaves[question.id] ?? question.starterCode ?? ""
                  }
                  stdin={question.stdinInput}
                  onCodeChange={setCode}
                  onRun={handleCodeRun}
                />
                {feedback === "idle" && runCount === 0 && (
                  <p className="text-xs text-ink-muted">
                    Run your code at least once before submitting.
                  </p>
                )}
              </div>
            )
          ) : question.type === "multiple_choice" && question.choices ? (
            <fieldset className="space-y-2">
              {question.choices.map((choice, i) => (
                <label
                  key={i}
                  className="flex cursor-pointer items-center gap-3"
                >
                  <input
                    type="radio"
                    name="choice"
                    value={i}
                    checked={selectedChoice === i}
                    onChange={() => setSelectedChoice(i)}
                    disabled={inputDisabled}
                    className="accent-brand"
                  />
                  <span className="text-sm text-ink">{choice}</span>
                </label>
              ))}
            </fieldset>
          ) : question.type === "free_text" ? (
            <Textarea
              autoGrow
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={inputDisabled}
              rows={4}
              placeholder="Your answer…"
            />
          ) : question.type === "fill_blank" ? (
            <Input
              type="text"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={inputDisabled}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSubmit();
              }}
              placeholder="Your answer…"
            />
          ) : (
            // type_output / fake_compiler — multi-line so predictions can
            // include ASCII art, not just a single line of text.
            <Textarea
              autoGrow
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={inputDisabled}
              rows={4}
              className="font-mono text-sm"
              placeholder="Your answer…"
            />
          )}

          {/* Feedback */}
          {feedback === "correct" && (
            <Alert tone="success">Correct!</Alert>
          )}
          {feedback === "incorrect" && (
            <Alert tone="danger">Incorrect — try again.</Alert>
          )}
          {feedback === "submitted" && (
            <Alert tone="info">Answer submitted for review.</Alert>
          )}
          {question.id in failedSaves && (
            <Alert tone="danger">
              Your last answer didn&apos;t save. Please submit it again.
            </Alert>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-1">
            {feedback === "idle" && (
              <Button
                onClick={handleSubmit}
                disabled={isCodingQuestion && runCount === 0}
              >
                Submit
              </Button>
            )}
            {(feedback === "correct" || feedback === "submitted") && (
              <Button onClick={() => goTo(currentIdx + 1)}>Next →</Button>
            )}
            {feedback === "incorrect" && (
              <Button
                variant="secondary"
                onClick={() => {
                  setFeedback("idle");
                }}
              >
                Try again
              </Button>
            )}
          </div>
        </Card>
      </div>
    </Container>
  );
}
