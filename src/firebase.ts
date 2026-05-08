// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDxRoaRsVemjde4oFWl_J_S5oE7-4RUVSI",
  authDomain: "quantisfinance.firebaseapp.com",
  projectId: "quantisfinance",
  storageBucket: "quantisfinance.firebasestorage.app",
  messagingSenderId: "496025433281",
  appId: "1:496025433281:web:02c4486c1bd453937e9040",
  measurementId: "G-RE6YJVSTZT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);