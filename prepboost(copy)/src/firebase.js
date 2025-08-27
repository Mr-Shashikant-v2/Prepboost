import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBaXPGOziDJive22zQ_O6Qm_DzsHBhlccw",
  authDomain: "prep-boost.firebaseapp.com",
  projectId: "prep-boost",
  storageBucket: "prep-boost.firebasestorage.app",
  messagingSenderId: "1073408859722",
  appId: "1:1073408859722:web:35567835c127ab61e490b3",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);
