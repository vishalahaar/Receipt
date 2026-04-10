import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCC_OLwe-O1en3gPUU9a_yy_E9_1pO7rxU",
  authDomain: "receipt-765cb.firebaseapp.com",
  projectId: "receipt-765cb",
  storageBucket: "receipt-765cb.firebasestorage.app",
  messagingSenderId: "1016426395584",
  appId: "1:1016426395584:web:9a1b3894236782f894ba25"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);
