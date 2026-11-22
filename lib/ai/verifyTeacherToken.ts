import { createRemoteJWKSet, jwtVerify } from "jose";

// Firebase ID tokens are standard RS256 JWTs. They're verifiable with just
// the project's public ID (no service account / firebase-admin needed) by
// checking the signature against Google's public JWKS for Firebase Auth,
// plus the standard aud/iss claims. See firestore.rules for the equivalent
// "is this caller the teacher" check on the Firestore side.
//
// Note: this must be the `jwk` metadata endpoint, not `x509` — the x509
// endpoint returns PEM certificates keyed by kid, a different shape than the
// `{ keys: [...] }` JWK Set `createRemoteJWKSet` expects, and silently fails
// verification (every token gets rejected as "Unauthorized").
const JWKS = createRemoteJWKSet(
  new URL(
    "https://www.googleapis.com/service_accounts/v1/metadata/jwk/securetoken@system.gserviceaccount.com",
  ),
);

const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;

/** Verifies `idToken` belongs to a signed-in Firebase user whose email
 * matches NEXT_PUBLIC_TEACHER_EMAIL. Never throws — any failure (expired
 * token, wrong project, wrong email, malformed input) resolves to false. */
export async function verifyTeacherToken(
  idToken: string | undefined | null,
): Promise<boolean> {
  if (!idToken || !projectId) return false;

  try {
    const { payload } = await jwtVerify(idToken, JWKS, {
      issuer: `https://securetoken.google.com/${projectId}`,
      audience: projectId,
    });
    const isTeacherEmail =
      typeof payload.email === "string" &&
      payload.email === process.env.NEXT_PUBLIC_TEACHER_EMAIL;
    if (!isTeacherEmail) {
      console.error("verifyTeacherToken: token email did not match teacher email", {
        tokenEmail: payload.email,
      });
    }
    return isTeacherEmail;
  } catch (err) {
    console.error("verifyTeacherToken: token verification failed", err);
    return false;
  }
}
