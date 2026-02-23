import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// ❌ ไม่ต้องใช้ analytics ถ้าไม่จำเป็น

const firebaseConfig = {
  apiKey: "AIzaSyBNgbx_2VRqIcA0zA-YmzP3w0ZLQsDaVnM",
  authDomain: "qr-computer-maintenance.firebaseapp.com",
  projectId: "qr-computer-maintenance",
  storageBucket: "qr-computer-maintenance.appspot.com",
  messagingSenderId: "87871978162",
  appId: "1:87871978162:web:42c193547fc5b68240e7ab"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
