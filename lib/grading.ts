import {
  collectionGroup,
  getCountFromServer,
  getDocs,
  getDoc,
  doc,
  query,
  where,
  updateDoc,
  serverTimestamp,
  DocumentReference,
  FirestoreError,
  QueryDocumentSnapshot,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Attempt, Question, Submission } from "./types";

export type PendingAttempt = {
  attemptRef: DocumentReference;
  attempt: Attempt;
  assignmentId: string;
  assignmentTitle: string;
  question: Question;
};

// Needs the collection-group index in firestore.indexes.json.
function pendingQuery() {
  return query(
    collectionGroup(db, "attempts"),
    where("isCorrect", "==", null),
    where("gradedManually", "==", null)
  );
}

async function getPendingDocs(): Promise<QueryDocumentSnapshot[]> {
  try {
    return (await getDocs(pendingQuery())).docs;
  } catch (err) {
    if ((err as FirestoreError).code !== "failed-precondition") throw err;
    // The index isn't deployed yet: read every attempt and filter here.
    console.warn("Pending-attempts index missing; reading all attempts.", err);
    const snap = await getDocs(collectionGroup(db, "attempts"));
    return snap.docs.filter((d) => {
      const data = d.data();
      return data.isCorrect === null && data.gradedManually === null;
    });
  }
}

export async function countPendingAttempts(): Promise<number> {
  try {
    return (await getCountFromServer(pendingQuery())).data().count;
  } catch {
    // Offline, or the index is missing.
    return (await getPendingDocs()).length;
  }
}

export async function getPendingAttempts(): Promise<PendingAttempt[]> {
  const pending = await getPendingDocs();

  const assignmentCache = new Map<string, string>();
  const questionCache = new Map<string, Question>();

  const resolved = await Promise.all(
    pending.map(async (attemptDoc) => {
      const attempt = { id: attemptDoc.id, ...attemptDoc.data() } as Attempt;
      const subRef = attemptDoc.ref.parent.parent;
      if (!subRef) return null;
      const subSnap = await getDoc(subRef);
      if (!subSnap.exists()) return null;
      const submission = subSnap.data() as Omit<Submission, "id">;
      const assignmentId = submission.assignmentId;

      let assignmentTitle = assignmentCache.get(assignmentId);
      if (!assignmentTitle) {
        const aSnap = await getDoc(doc(db, "assignments", assignmentId));
        assignmentTitle = aSnap.exists()
          ? (aSnap.data().title as string)
          : "Unknown assignment";
        assignmentCache.set(assignmentId, assignmentTitle);
      }

      const qKey = `${assignmentId}/${attempt.questionId}`;
      let question = questionCache.get(qKey);
      if (!question) {
        const qSnap = await getDoc(
          doc(db, "assignments", assignmentId, "questions", attempt.questionId)
        );
        question = qSnap.exists()
          ? ({ id: qSnap.id, ...qSnap.data() } as Question)
          : ({ id: attempt.questionId, prompt: "Unknown question" } as Question);
        questionCache.set(qKey, question);
      }

      return {
        attemptRef: attemptDoc.ref,
        attempt,
        assignmentId,
        assignmentTitle,
        question,
      } as PendingAttempt;
    })
  );

  return resolved
    .filter((r): r is PendingAttempt => r !== null)
    .sort(
      (a, b) =>
        (a.attempt.createdAt?.toMillis?.() ?? 0) -
        (b.attempt.createdAt?.toMillis?.() ?? 0)
    );
}

export async function gradeAttempt(
  ref: DocumentReference,
  opts: { correct: boolean; feedback?: string }
): Promise<void> {
  await updateDoc(ref, {
    gradedManually: opts.correct,
    ...(opts.feedback !== undefined ? { feedback: opts.feedback } : {}),
    gradedAt: serverTimestamp(),
  });
}
