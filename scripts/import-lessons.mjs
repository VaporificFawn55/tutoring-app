// Adds the lessons in content/lessons/ to the app's Lessons tab.
//
//   npm run import-lessons                 add missing lessons as drafts
//   npm run import-lessons -- --publish    add them already published
//   npm run import-lessons -- --check      only read the files; no sign-in
//   npm run import-lessons -- --remove-numbered
//       also delete the earlier "Lesson 1: ..." set, including edits made to it
//
// You sign in as the teacher by typing the password here; it is never saved.
// Lessons whose title already exists are skipped, so edits made in the app are
// never overwritten; the one exception is that a lesson with no cheat sheet yet
// gets one added. If App Check is enforced for Authentication or Firestore,
// Firebase will reject this script.

import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { fileURLToPath } from "node:url";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import {
  collection,
  doc,
  getDocs,
  getFirestore,
  serverTimestamp,
  terminate,
  writeBatch,
} from "firebase/firestore";
import { loadLessons } from "./lessons.mjs";

// The first version of this course, replaced by one lesson per topic. Only these
// exact titles are ever deleted.
const NUMBERED_TITLES = new Set([
  "Lesson 1: Variables, Types, and Basic Math",
  "Lesson 2: More Types and Changing Types",
  "Lesson 3: Print, Comments, and f-strings",
  "Lesson 4: Unit 1 Practice and Mini-Project",
  "Lesson 5: Getting Input from the User",
  "Lesson 6: True, False, and Comparisons",
  "Lesson 7: Making Choices with if and else",
  "Lesson 8: elif and Joining Conditions",
  "Lesson 9: while Loops",
  "Lesson 10: for Loops and range()",
  "Lesson 11: Nested Loops and Patterns",
  "Lesson 12: Debugging and Rock-Paper-Scissors",
  "Lesson 13: Lists Store Many Things",
  "Lesson 14: Looping Through Lists",
  "Lesson 15: Dictionaries",
  "Lesson 16: Data Project with Lists and Dictionaries",
  "Lesson 17: Functions for Reusing Code",
  "Lesson 18: Parameters and Return Values",
  "Lesson 19: Putting Functions to Work",
  "Lesson 20: Saving Data in Files",
  "Lesson 21: Planning Your Final Project",
  "Lesson 22: Building Your Project, Part 1",
  "Lesson 23: Finishing and Polishing Your Project",
  "Lesson 24: Showcase and What Comes Next",
]);

function fail(message) {
  console.error(message);
  process.exit(1);
}

/** Prompts without echoing what is typed. */
function askHidden(question) {
  const silent = new Writable({ write: (_chunk, _encoding, done) => done() });
  const rl = createInterface({ input: process.stdin, output: silent, terminal: true });
  process.stdout.write(question);

  return new Promise((resolve) => {
    let answer = "";
    rl.question("", (value) => {
      answer = value;
      rl.close();
    });
    rl.on("SIGINT", () => process.exit(130));
    rl.on("close", () => {
      process.stdout.write("\n");
      resolve(answer);
    });
  });
}

const args = process.argv.slice(2);
const FLAGS = ["--publish", "--check", "--remove-numbered"];
const unknown = args.filter((a) => !FLAGS.includes(a));
// A mistyped flag must not silently fall through to an upload.
if (unknown.length) fail(`Unknown option: ${unknown.join(" ")}`);
const publish = args.includes("--publish");
const removeNumbered = args.includes("--remove-numbered");

const lessons = await loadLessons();

if (args.includes("--check")) {
  for (const { title, group, blocks } of lessons) {
    const code = blocks.filter((b) => b.kind === "code").length;
    console.log(`${group} / ${title} (${blocks.length - code} text, ${code} code)`);
  }
  console.log(`\n${lessons.length} lessons read. Nothing was uploaded.`);
  process.exit(0);
}

try {
  process.loadEnvFile(fileURLToPath(new URL("../.env.local", import.meta.url)));
} catch {
  fail("Could not read .env.local. See .env.local.example.");
}

const env = process.env;
const app = initializeApp({
  apiKey: env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: env.NEXT_PUBLIC_FIREBASE_APP_ID,
});
const email = env.NEXT_PUBLIC_TEACHER_EMAIL;
if (!email) fail("NEXT_PUBLIC_TEACHER_EMAIL is not set in .env.local.");

console.log(
  `Project: ${env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}\n` +
    `Lessons will be added as ${publish ? "PUBLISHED (the student can see them)" : "drafts"}.`,
);
if (removeNumbered) {
  console.log('The old "Lesson 1: ..." set will be DELETED, including any edits to it.');
}
const password = await askHidden(`Password for ${email}: `);
if (!password) fail("No password entered. Nothing was uploaded.");

let user;
try {
  ({ user } = await signInWithEmailAndPassword(getAuth(app), email, password));
} catch (err) {
  fail(`Sign-in failed (${err.code ?? err.message}). Nothing was uploaded.`);
}

const db = getFirestore(app);

try {
  const { docs } = await getDocs(collection(db, "lessons"));
  const numbered = docs.filter((d) => NUMBERED_TITLES.has(d.data().title));
  const removing = new Set(removeNumbered ? numbered : []);
  const keptDocs = docs.filter((d) => !removing.has(d));
  const kept = keptDocs.map((d) => d.data());
  const titles = new Set(kept.map((l) => l.title));
  const missing = lessons.filter((l) => !titles.has(l.title));

  const cheatSheets = new Map(lessons.map((l) => [l.title, l.cheatSheet]));
  const needsCheatSheet = keptDocs.filter(
    (d) => d.data().cheatSheet === undefined && cheatSheets.get(d.data().title),
  );

  if (missing.length || removing.size || needsCheatSheet.length) {
    // New lessons go after the ones being kept. One batch: all or nothing.
    let order = Math.max(0, ...kept.map((l) => l.order ?? 0));
    const batch = writeBatch(db);
    for (const old of removing) batch.delete(old.ref);
    for (const d of needsCheatSheet) {
      batch.update(d.ref, { cheatSheet: cheatSheets.get(d.data().title) });
    }
    for (const lesson of missing) {
      batch.set(doc(collection(db, "lessons")), {
        ...lesson,
        order: ++order,
        published: publish,
        createdBy: user.uid,
        createdAt: serverTimestamp(),
      });
    }
    await batch.commit();
  }

  console.log(`Added ${missing.length} lessons. Removed ${removing.size} old numbered lessons.`);
  console.log(`Added a cheat sheet to ${needsCheatSheet.length} lessons already there.`);
  const skipped = lessons.filter((l) => titles.has(l.title)).map((l) => l.title);
  if (skipped.length) console.log(`Skipped, already there: ${skipped.join(", ")}`);
  if (numbered.length && !removeNumbered) {
    console.log(
      `${numbered.length} old "Lesson 1: ..." lessons are still there. ` +
        "Run again with -- --remove-numbered to delete them.",
    );
  }
} catch (err) {
  fail(`Upload failed (${err.code ?? err.message}). Nothing was changed.`);
}

await terminate(db);
process.exit(0);
