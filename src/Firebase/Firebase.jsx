import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDUhqx10149iIyO4gAJ4l-zcFlk72ghIRk",
  authDomain: "meddev-maindb.firebaseapp.com",
  projectId: "meddev-maindb",
  storageBucket: "meddev-maindb.firebasestorage.app",
  messagingSenderId: "531130329759",
  appId: "1:531130329759:web:bf01ce28eef842971e10aa"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const storage = getStorage(app);
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
// ...existing code..