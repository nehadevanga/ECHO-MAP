const firebaseConfig = {
  apiKey: "AIzaSyAnoNnq8zR6tby6QiilpbPvpSwp8ZlACpE",
  authDomain: "echo-map-631f6.firebaseapp.com",
  projectId: "echo-map-631f6",
  storageBucket: "echo-map-631f6.firebasestorage.app",
  messagingSenderId: "957564266948",
  appId: "1:957564266948:web:5edb6630261b3512d39c91"
};
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";

const app = initializeApp(firebaseConfig);

console.log("✅ Firebase Connected Successfully!");