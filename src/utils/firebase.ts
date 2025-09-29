import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyCTm2xfnHeBZ3fJQAS7bnX20o9b5Qny72w",
  authDomain: "kt-passport.firebaseapp.com",
  projectId: "kt-passport",
  storageBucket: "kt-passport.firebasestorage.app",
  messagingSenderId: "128765387125",
  appId: "1:128765387125:web:1027716a864a03c62b733c",
  measurementId: "G-MK35PH41CJ"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);