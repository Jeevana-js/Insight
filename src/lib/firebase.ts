
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBIowLSqTDm8lrjDeWT-7KgJe_ofWnD9Ps",
  authDomain: "class-10-tutor.firebaseapp.com",
  projectId: "class-10-tutor",
};

// Initialize Firebase
const app = getApps().length ? getApp() : initializeApp(firebaseConfig);
const auth = getAuth(app);

export { app, auth };
