/** Shuffles a multiple-choice draft's `choices` (Fisher-Yates) and remaps
 * `correctIndex` so it still points at the same answer. The model tends to put
 * the correct answer first. Mutates and returns `draft`; leaves it untouched if
 * choices/correctIndex are missing or invalid. `random` is injectable for tests. */
export function shuffleChoices<
  T extends { choices?: unknown; correctIndex?: unknown },
>(draft: T, random: () => number = Math.random): T {
  const { choices, correctIndex } = draft;
  if (
    !Array.isArray(choices) ||
    typeof correctIndex !== "number" ||
    !Number.isInteger(correctIndex) ||
    correctIndex < 0 ||
    correctIndex >= choices.length
  ) {
    return draft;
  }

  const tagged = choices.map((text, i) => ({ text, correct: i === correctIndex }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  draft.choices = tagged.map((c) => c.text);
  draft.correctIndex = tagged.findIndex((c) => c.correct);
  return draft;
}
