# Tutoring App

A single-teacher / single-student coding-practice platform.

## Purpose

I built this app to support the student I'm currently tutoring. It gives them a
private space to practice programming between our sessions: I (the teacher)
author coding exercises, publish them when they're ready, and the student works
through them on their own. Most questions grade themselves instantly so the
student gets immediate feedback, while open-ended answers come back to me to
review by hand. It's intentionally scoped to one teacher and one student.

## Features so far

### Accounts & roles
- Email/password sign-in via Firebase Authentication.
- Two fixed roles — **teacher** and **student** — assigned automatically on
  first sign-in based on the account's email. Each role has its own protected
  section of the app, enforced by Firestore security rules.

### Teacher
- **Assignments dashboard** listing every assignment with its published/draft
  status.
- **Create, edit, and delete** assignments (title, description, and display
  order).
- **Publish / un-publish** each assignment to control what the student can see.
- **Add, edit, and order questions** within an assignment, in five formats:
  - **Multiple Choice** — pick the correct option.
  - **Type Output** — predict the output of a Python snippet (multi-line,
    so expected output can be ASCII art, not just one line).
  - **Fill in the Blank** — supply the token that completes the code.
  - **Fake Compiler** — a terminal-styled snippet to reason about.
  - **Free Text** — an open-ended answer (not auto-graded).
- **Grading inbox** listing every attempt awaiting manual review — free-text
  answers and code exercises without an auto-grade target — as
  correct/incorrect, with optional written feedback and a private grader note
  per question. A badge shows how many are waiting.
- **Per-assignment grading view** showing the student's full answer history
  and scores, with inline grading for anything still pending.
- **Draft with AI** — in the question editor, type a topic and generate a
  full draft with Claude: the prompt text plus the type-specific answer key
  (choices + correct option, code + expected output, or starter code +
  expected stdout, depending on the question type selected). The AI doesn't
  execute the code it writes, so review the generated answer/output before
  saving — nothing is saved until you submit the form.
- **Lessons** — author an ordered sequence of text and Python code blocks,
  mark individual code blocks runnable, and publish / un-publish each lesson
  independently of assignments.
- **Mark assignments completed** — an Active / Completed tab split, separate
  from publish state, so finished assignments stop cluttering the main list.
  Fully manual (a "Mark Completed" / "Restore" button) and independent of the
  student's own per-assignment progress.
- **View as Student** — a nav link that drops the teacher into the student's
  dashboard, lessons, and assignment review views showing the real student's
  actual data (their real progress, scores, submitted answers). It's
  read-only: the teacher is routed to the review page instead of the live
  question runner, so nothing can be submitted or changed on the student's
  behalf while previewing.

Grader notes are private to the teacher (stored outside the question doc a
student ever reads) — but this app is client-only, so answer keys
(`correctAnswer`, `expectedStdout`, etc.) are not hidden from a student who
opens DevTools. Don't rely on them as a secret.

### Student
- **Assignments dashboard** showing only published assignments, each with a
  status badge (Not started / In progress / Completed) and score so far.
- **Question runner** that presents one question at a time and preserves the
  formatting of the prompt exactly as the teacher wrote it.
- **Free navigation** — Previous / Next controls let the student flip through
  every question in an assignment without being forced to answer, to preview
  or revisit any of them.
- **Instant auto-grading** for all question types except free text, with
  correct / try-again / submitted feedback.
- **Resume support** — progress is saved per question, so the student picks up
  where they left off.
- **Completion summary** with an auto-graded score plus an overall score once
  any free-text answers have been reviewed.
- **Review completed assignments** — a dedicated page per assignment showing
  exactly what was submitted for every question (including re-runnable code
  and captured output), its correct/incorrect status, and any written
  feedback from the teacher. The dashboard lists completed assignments
  separately from active ones and links straight into this view.
- **Python Playground** — a sandbox to run Python outside of any assignment.
  Nothing written there is graded or saved.
- **Lessons library** — browse published lessons and run any code block
  marked runnable right in the browser.

Code written anywhere (the Playground, code-exercise questions, lesson code
blocks) is syntax-highlighted like a native Python editor (keywords, strings,
comments, numbers).

### Appearance
- **Dark mode toggle** — a sun/moon button in the nav bar switches the whole
  app between light and dark. Defaults to light and is remembered per
  browser (`localStorage`); it does not follow the OS theme.

## Firebase project setup

1. Go to [Firebase console](https://console.firebase.google.com) and create a new project.
2. Enable **Authentication → Email/Password** sign-in method.
3. Create two user accounts manually in Authentication → Users:
   - The teacher account
   - The student account
4. Enable **Firestore Database** in production mode (deploy the rules below before use).
5. Register a **Web app** in Project Settings → Your apps and copy the config.

## Environment variables

Copy `.env.local.example` to `.env.local` and fill in the six Firebase config
values plus the two role emails:

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_TEACHER_EMAIL=
NEXT_PUBLIC_STUDENT_EMAIL=
ANTHROPIC_API_KEY=
```

Two more variables are optional; see [Bot protection](#bot-protection).

`ANTHROPIC_API_KEY` is server-only (no `NEXT_PUBLIC_` prefix) and powers the
"Draft with AI" button. Get one from the
[Anthropic console](https://console.anthropic.com). The API route that uses
it (`app/api/generate-question`) verifies the caller is signed in as the
teacher by checking their Firebase ID token directly against Google's public
keys — no service account or `firebase-admin` required.

## Role configuration

Set `NEXT_PUBLIC_TEACHER_EMAIL` and `NEXT_PUBLIC_STUDENT_EMAIL` in `.env.local`
to the actual emails of the two accounts you created in Firebase Auth
(`lib/roles.ts` reads these env vars). Keep the same two emails in sync with the
hard-coded values in `firestore.rules`.

Roles are assigned the first time each user signs in — the app writes a `users/{uid}` doc with `role: "teacher"` or `role: "student"` based on the email match.

## Firestore security rules

Deploy `firestore.rules` and `firestore.indexes.json` to your project:

```bash
# install Firebase CLI if needed
npm install -g firebase-tools
firebase login
firebase use <your-project-id>
firebase deploy --only firestore:rules,firestore:indexes
```

The index lets the teacher pages query only the answers waiting for review.
Until it has finished building, they fall back to reading every attempt.

## Bot protection

| Layer | What it stops | Setup |
| --- | --- | --- |
| Firestore rules | Reading content without being the teacher or student | Deploy the rules |
| Closed sign-up | Bots creating accounts | Console |
| Firebase App Check | Scripts calling Firebase directly | Console + env var |
| API rate limit | Floods on `/api/generate-question` (10 per minute per IP, per server instance) | None |
| `robots.txt` + `X-Robots-Tag` | Search engines and well-behaved crawlers | None |

Bots can call Firebase directly with the public API key, skipping the website
entirely, so the first three layers matter most.

### 1. Deploy the rules

```bash
firebase deploy --only firestore:rules
```

### 2. Close sign-up

In Firebase console → Authentication → Settings → **User actions**, untick
**Enable create (sign-up)**. The app only uses the two accounts you created by
hand. Keep **email enumeration protection** on.

### 3. Turn on App Check

1. In Google Cloud console → reCAPTCHA, create a **website**, **score-based**
   key (no checkbox challenge) for your production domain. Don't add
   `localhost`.
2. In Firebase console → App Check → **Apps**, register the web app with the
   **reCAPTCHA Enterprise** provider using that key.
3. Set `NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY` in Vercel and redeploy.
4. For local development, also set the key in `.env.local` along with
   `NEXT_PUBLIC_APPCHECK_DEBUG_TOKEN=true`. Restart `npm run dev`, copy the
   token from the browser console, and register it under App Check → Apps →
   **Manage debug tokens**.
5. Watch App Check → **APIs** until requests show as verified, then click
   **Enforce** for Cloud Firestore. Authentication enforcement is a preview
   feature; enable it separately, after Firestore works.

Nothing is rejected until you enforce. If real sign-ins or reads start failing
afterwards, click **Unenforce**.

reCAPTCHA Enterprise has a monthly no-cost quota (10,000 assessments at the
time of writing); see the current pricing before enabling billing.

### Optional: Vercel Firewall

For protection in front of the whole site, open the Vercel project → Firewall
and enable the bot protection rules, or Attack Challenge Mode during an attack.

## Course lessons

`content/lessons/` holds beginner Python lessons, one per topic, grouped under
headings such as Basics and Loops. To add them to the Lessons tab:

```bash
npm run import-lessons
```

It asks for the teacher password and adds the lessons as **drafts**; publish
each one from the Lessons tab. Options go after `--`:

- `--publish` adds them already published.
- `--remove-numbered` also deletes the earlier "Lesson 1: ..." set, if you
  imported it, including any edits made to it.
- `--check` only reads the files; no sign-in.

Lessons whose title already exists are skipped, except that one with no cheat
sheet yet gets one added. After importing, edit lessons in the app; changing the
files doesn't update them. Only code blocks marked
`python run` get a Run button (those boxes can't take `input()`).

### Styling lesson text

In a text block, start a line with `# ` for a header or `## ` for a smaller one,
wrap words in `**two stars**` for bold, and indent a line 4 spaces to show it as
a sample. The **Group** field sets which heading a lesson is listed under.

The student's Lessons tab opens on the first topic. Beside each lesson the
student sees a topic menu, an "On this page" list built from the `# ` headers,
and the **Cheat sheet** field (one `code | meaning` item per line).

## Local development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Unauthenticated visitors are redirected to `/login`.

## Vercel deployment

1. Push to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Add all six `NEXT_PUBLIC_FIREBASE_*` environment variables plus `NEXT_PUBLIC_TEACHER_EMAIL`, `NEXT_PUBLIC_STUDENT_EMAIL`, and `ANTHROPIC_API_KEY` in Vercel → Project Settings → Environment Variables.
4. Deploy.
