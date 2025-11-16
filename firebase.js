// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-auth.js";

// ✅ Your Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyC9Bik1T4YuP25tWsQWyOw33gq8DT326k4",
  authDomain: "aforextools.firebaseapp.com",
  projectId: "aforextools",
  storageBucket: "aforextools.firebasestorage.app",
  messagingSenderId: "478001681183",
  appId: "1:478001681183:web:74d1a10e00cc5d0fc0d62a",
  measurementId: "G-289DT07EH0"
};

// 🔥 Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
