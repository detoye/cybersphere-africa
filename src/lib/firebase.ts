import { initializeApp, getApps, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

function getApp(): FirebaseApp | null {
  if (!firebaseConfig.apiKey) return null;
  if (typeof window === 'undefined') return null;
  if (getApps().length === 0) {
    return initializeApp(firebaseConfig);
  }
  return getApps()[0];
}

function getAuthInstance(): Auth | null {
  const app = getApp();
  return app ? getAuth(app) : null;
}

function getDbInstance(): Firestore | null {
  const app = getApp();
  return app ? getFirestore(app) : null;
}

function getStorageInstance(): FirebaseStorage | null {
  const app = getApp();
  return app ? getStorage(app) : null;
}

export const app = getApp();
export const auth = getAuthInstance();
export const db = getDbInstance();
export const storage = getStorageInstance();
