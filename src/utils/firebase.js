// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7VlXR9luPXltEv3A7-UvHQzOUITC_Fi0",
  authDomain: "netflix-gpt-404fc.firebaseapp.com",
  projectId: "netflix-gpt-404fc",
  storageBucket: "netflix-gpt-404fc.firebasestorage.app",
  messagingSenderId: "705719665336",
  appId: "1:705719665336:web:352427b23b665df4a02a4d",
  measurementId: "G-1EYX54R58X"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
 const analytics = getAnalytics(app);
 export const auth = getAuth();