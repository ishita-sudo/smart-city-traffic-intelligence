// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD5DD3MgMXcgVOuhK531Y_l8LWpptW-qqU",
  authDomain: "docsite-4b041.firebaseapp.com",
  projectId: "docsite-4b041",
  storageBucket: "docsite-4b041.firebasestorage.app",
  messagingSenderId: "77991682791",
  appId: "1:77991682791:web:aeb82a1240ebf3ca6b3842",
  measurementId: "G-WZWDCJNN71"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);