// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyA_0jhg3sbNnBJacy8MtrqiHKH8y-Svmgc",
  authDomain: "bereket-f6c25.firebaseapp.com",
  projectId: "bereket-f6c25",
  storageBucket: "bereket-f6c25.firebasestorage.app",
  messagingSenderId: "681441852702",
  appId: "1:681441852702:web:3594b55eb9403339ba1d0f"
};

export const app = initializeApp(firebaseConfig);
export const db  = getFirestore(app);
export const auth = getAuth(app);