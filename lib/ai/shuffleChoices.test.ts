import { test } from "vitest";
import assert from "node:assert/strict";
import { shuffleChoices } from "./shuffleChoices";

const make = () => ({
  prompt: "q",
  choices: ["right", "a", "b", "c"],
  correctIndex: 0,
});

test("correctIndex still points at the correct answer after shuffling", () => {
  for (let n = 0; n < 500; n++) {
    const d = shuffleChoices(make());
    assert.equal(d.choices[d.correctIndex], "right");
  }
});

test("keeps the same set of choices (no loss or duplication)", () => {
  const d = shuffleChoices(make());
  assert.deepEqual([...d.choices].sort(), ["a", "b", "c", "right"]);
});

test("correct answer lands in every position over many runs", () => {
  const seen = new Set<number>();
  for (let n = 0; n < 500; n++) seen.add(shuffleChoices(make()).correctIndex);
  assert.deepEqual([...seen].sort(), [0, 1, 2, 3]);
});

test("is deterministic with an injected random", () => {
  const a = shuffleChoices(make(), () => 0.3);
  const b = shuffleChoices(make(), () => 0.3);
  assert.deepEqual(a, b);
});

test("handles a non-first correct index", () => {
  const d = shuffleChoices({ choices: ["a", "b", "right"], correctIndex: 2 });
  assert.equal(d.choices[d.correctIndex as number], "right");
});

test("leaves invalid drafts untouched", () => {
  const cases = [
    { prompt: "x" },
    { choices: ["a", "b"], correctIndex: 5 },
    { choices: ["a", "b"], correctIndex: -1 },
    { choices: ["a", "b"], correctIndex: 0.5 },
    { choices: ["a", "b"], correctIndex: "0" },
    { choices: "nope", correctIndex: 0 },
  ];
  for (const c of cases) {
    const copy = structuredClone(c);
    assert.deepEqual(shuffleChoices(c), copy);
  }
});
