// export const admin = require("firebase-admin");

// const serviceAccount = JSON.parse(
//   process.env.NEXT_PUBLIC_FIREBASE_SERVICE_ACCOUNT_KEYS
// );

// if (admin.apps.length === 0) {
//   admin.initializeApp({
//     credential: admin.credential.cert(serviceAccount),
//   });
// }

// export const adminDB = admin.firestore();


// lib/firestore/firebase_admin.js
import admin from "firebase-admin";

if (!admin.apps.length) {
  // Prefer a single JSON env variable (FIREBASE_SERVICE_ACCOUNT)
  let serviceAccount = null;

  try {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
    // Guard against undefined or the literal string "undefined"
    if (raw && raw !== "undefined") {
      // If Vercel/other stored it as a JSON string, parse it
      serviceAccount = typeof raw === "string" ? JSON.parse(raw) : raw;
    }
  } catch (err) {
    console.error("Failed to parse FIREBASE_SERVICE_ACCOUNT:", err);
    serviceAccount = null;
  }

  // Fallback to individual env vars (private key may contain \n encoded as \\n)
  const privateKeyEnv = process.env.FIREBASE_PRIVATE_KEY;
  const privateKey =
    privateKeyEnv && privateKeyEnv !== "undefined"
      ? privateKeyEnv.replace(/\\n/g, "\n")
      : undefined;

  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const projectId = process.env.FIREBASE_PROJECT_ID;

  if (serviceAccount) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
  } else if (privateKey && clientEmail && projectId) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  } else {
    // No admin creds — log a clear error but don't crash at import time
    // (you may still fail later when attempting admin ops)
    console.warn(
      "Firebase Admin not initialized - missing service account or private key env vars."
    );
  }
}

export const adminDB = admin.firestore();
export default admin;
