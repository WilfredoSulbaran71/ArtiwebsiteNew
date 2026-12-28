import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyCtO2b01X1u4ipONIhL5UJmQLvsz5fq6ok",
  authDomain: "artiweb-base.firebaseapp.com",
  projectId: "artiweb-base",
  storageBucket: "artiweb-base.firebasestorage.app",
  messagingSenderId: "399476946921",
  appId: "1:399476946921:web:75c54ef5262293e97efd78"
};

// Initialize app lazily to prevent load errors
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Use the Firestore database "default" of artiweb-base (sin paréntesis)
export const db = getFirestore(app, "default");
export const auth = getAuth(app);

// Test server connection to Firestore
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
    console.log("Firebase Firestore connected successfully.");
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.warn("Please check your Firebase configuration or network. Firestore client is offline.");
    }
  }
}

testConnection();
