// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCFbxTu658DBCW8v80NK_YcOGwHPaQiJcU",
  authDomain: "auth-0906.firebaseapp.com",
  projectId: "auth-0906",
  storageBucket: "auth-0906.firebasestorage.app",
  messagingSenderId: "178719237036",
  appId: "1:178719237036:web:917871b06cdc4bb8215009",
  measurementId: "G-HTNT6NHJ7T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;