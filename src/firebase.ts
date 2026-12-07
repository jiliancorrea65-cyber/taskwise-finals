// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC79YXxjsu_TnqAgaHp7LbGAbPI2vzDIds",
  authDomain: "taskwise-finals.firebaseapp.com",
  projectId: "taskwise-finals",
  storageBucket: "taskwise-finals.firebasestorage.app",
  messagingSenderId: "799624229246",
  appId: "1:799624229246:web:983d7d8b01b8869d8b832f"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);