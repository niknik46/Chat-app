// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from 'firebase/auth';
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDp691G0UVUUmagQv8821uRSNyp8_B7mrM",
  authDomain: "chatapp-5f610.firebaseapp.com",
  projectId: "chatapp-5f610",
  storageBucket: "chatapp-5f610.firebasestorage.app",
  messagingSenderId: "1054165530483",
  appId: "1:1054165530483:web:b33adb91d4fd03c642f706"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);