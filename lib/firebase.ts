import { initializeApp, getApps, FirebaseApp } from "firebase/app";
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from "firebase/app-check";
import { getAuth, Auth } from "firebase/auth";
import {
  getFirestore,
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  Firestore,
} from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Firebase Web SDK requires a browser environment; skip init during SSR.
// Auth/db are null on the server but are never accessed (only used inside
// useEffect / event handlers which run client-side only).
const isBrowser = typeof window !== "undefined";

const app: FirebaseApp | null = isBrowser
  ? getApps().length === 0
    ? initializeApp(firebaseConfig)
    : getApps()[0]
  : null;

// App Check: attaches a reCAPTCHA Enterprise attestation to Firebase requests
// so the backend can reject bots and scripts that call it directly. Must run
// before Auth/Firestore are first used. Skipped when no site key is set. This
// only sends tokens — rejection is switched on per service in the Firebase
// console ("Enforce").
const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_ENTERPRISE_SITE_KEY;

if (app && recaptchaSiteKey) {
  // reCAPTCHA can't attest localhost, so development uses a debug token that
  // is registered in the console. Never active in production builds.
  const debugToken = process.env.NEXT_PUBLIC_APPCHECK_DEBUG_TOKEN;
  if (process.env.NODE_ENV !== "production" && debugToken) {
    Object.assign(self, {
      // "true" makes the SDK generate a token and print it to the console.
      FIREBASE_APPCHECK_DEBUG_TOKEN: debugToken === "true" ? true : debugToken,
    });
  }

  initializeAppCheck(app, {
    provider: new ReCaptchaEnterpriseProvider(recaptchaSiteKey),
    isTokenAutoRefreshEnabled: true,
  });
}

// Keeps the cache and any unsent writes in IndexedDB, so an answer submitted
// just before the tab closes is still sent on the next visit.
function initDb(app: FirebaseApp): Firestore {
  try {
    return initializeFirestore(app, {
      localCache: persistentLocalCache({
        tabManager: persistentMultipleTabManager(),
      }),
    });
  } catch {
    // Already initialized: dev hot reload runs this module again.
    return getFirestore(app);
  }
}

export const auth = (isBrowser && app ? getAuth(app) : null) as Auth;
export const db = (isBrowser && app ? initDb(app) : null) as Firestore;
 