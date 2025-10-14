
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "class-10-tutor",
  apiKey: "AIzaSyBIowLSqTDm8lrjDeWT-7KgJe_ofWnD9Ps",
  authDomain: "class-10-tutor.firebaseapp.com",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
