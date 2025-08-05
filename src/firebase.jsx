import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyD2tcBxlPYVhWBkALfBa9txfiSDQxkv7Vo",
  authDomain: "musicme-ce1ff.firebaseapp.com",
  projectId: "musicme-ce1ff",
  storageBucket: "musicme-ce1ff.firebasestorage.app",
  messagingSenderId: "215903315784",
  appId: "1:215903315784:web:f562b0bfd681782454757d"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const storage = getStorage(app);