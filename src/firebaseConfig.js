// src/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth, GoogleAuthProvider } from "firebase/auth"; // Add GoogleAuthProvider
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC_mme82dadvD2QlT9Znv9cqiW9duaHT1s",
  authDomain: "shop-a266d.firebaseapp.com",
  projectId: "shop-a266d",
  storageBucket: "shop-a266d.firebasestorage.app",
  messagingSenderId: "741561329363",
  appId: "1:741561329363:web:2758ef77a99c32ad885626",
  measurementId: "G-KDLNZM85KF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// Initialize Google Auth Provider
const googleProvider = new GoogleAuthProvider();

// Export the services you'll need
export { app, analytics, auth, db, storage, googleProvider };
export default app;