// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAvigk_zowM3lUFSafxYSgztY7yu07kL6I",
  authDomain: "notdefteri-50172.firebaseapp.com",
  projectId: "notdefteri-50172",
  storageBucket: "notdefteri-50172.firebasestorage.app",
  messagingSenderId: "692835685344",
  appId: "1:692835685344:web:1c9d480e51faddaaad1185"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);