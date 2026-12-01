import {
  collection,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  query,
  where,
  Query,
} from "firebase/firestore";
import { db } from "./firebase";
import type { Submission } from "./types";

// Counts matches without downloading them. Counting needs the server, so if it
// fails (offline, for example) this reads the documents, from cache if need be.
async function countDocs(q: Query): Promise<number> {
  try {
    return (await getCountFromServer(q)).data().count;
  } catch {
    return (await getDocs(q)).size;
  }
}

export async function getStudentUid(): Promise<string | null> {
  const snap = await getDocs(
    query(collection(db, "users"), where("role", "==", "student"), limit(1))
  );
  return snap.empty ? null : snap.docs[0].id;
}

export type ScoreSummary = {
  submission: Submission | null;
  autoScore: number;
  totalAutoGradable: number;
  achieved: number;
  total: number;
};

// achieved/total folds in manually-graded free_text answers on top of the
// stored auto-only autoScore/totalAutoGradable fields.
export async function getScoreSummary(
  assignmentId: string,
  studentUid: string
): Promise<ScoreSummary> {
  const subId = `${studentUid}_${assignmentId}`;
  const [subSnap, total] = await Promise.all([
    getDoc(doc(db, "submissions", subId)),
    countDocs(collection(db, "assignments", assignmentId, "questions")),
  ]);

  if (!subSnap.exists()) {
    return { submission: null, autoScore: 0, totalAutoGradable: 0, achieved: 0, total };
  }

  const submission = { id: subSnap.id, ...subSnap.data() } as Submission;
  const gradedCorrect = await countDocs(
    query(
      collection(db, "submissions", subId, "attempts"),
      where("gradedManually", "==", true)
    )
  );

  return {
    submission,
    autoScore: submission.autoScore,
    totalAutoGradable: submission.totalAutoGradable,
    achieved: submission.autoScore + gradedCorrect,
    total,
  };
}
