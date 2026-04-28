import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyDxEy9Hhbqs7DbgczaAtyjNiWcz9itu5RI",
  authDomain: "learning-app-5952b.firebaseapp.com",
  projectId: "learning-app-5952b",
  storageBucket: "learning-app-5952b.firebasestorage.app",
  messagingSenderId: "857662306306",
  appId: "1:857662306306:web:320ac740f9d85140228f1b"
};

export const app = initializeApp(firebaseConfig);

export const BASE_URL = "https://learning-app-5952b-default-rtdb.firebaseio.com/";