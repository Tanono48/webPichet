import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import "../Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    if (!email || !password) {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/status");
    } catch (error) {
      alert("อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    }
  };

  return (
    <div className="login-wrapper">
      <div className="login-card">

        <div className="icon-box">
          💻
        </div>

        <h2>
          ระบบแจ้งซ่อมคอมพิวเตอร์<br />
          วิทยาลัยเทคนิคสระบุรี
        </h2>

        <p className="subtitle">เข้าสู่ระบบสำหรับนักเรียน</p>

        <input
          type="email"
          placeholder="อีเมล"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="รหัสผ่าน"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-btn" onClick={login}>
          เข้าสู่ระบบ
        </button>

      </div>
    </div>
  );
}
