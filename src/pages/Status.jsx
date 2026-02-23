import { useState } from "react";
import {
  addDoc,
  collection,
  getDocs,
  query,
  where,
  serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase";
import "../Status.css";

export default function Status() {
  const [building, setBuilding] = useState("");
  const [floor, setFloor] = useState("");
  const [room, setRoom] = useState("");
  const [pcNumber, setPcNumber] = useState("");
  const [problem, setProblem] = useState("");
  const [status, setStatus] = useState("ยังไม่ได้ตรวจสอบ");
  const [history, setHistory] = useState([]);

  const reportsRef = collection(db, "reports");

  // 🔎 ตรวจสอบสถานะเครื่อง
  const checkStatus = async () => {
    if (!building || !room || !pcNumber) {
      alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const q = query(
      reportsRef,
      where("building", "==", building),
      where("room", "==", room),
      where("pcNumber", "==", pcNumber)
    );

    const snapshot = await getDocs(q);
    const data = snapshot.docs.map((doc) => doc.data());

    setHistory(data);

    if (data.length > 0) {
      setStatus("ใช้งานไม่ได้");
    } else {
      setStatus("ใช้งานได้");
    }
  };

  // 🚨 แจ้งปัญหา
  const reportProblem = async () => {
    if (!problem) {
      alert("กรุณากรอกรายละเอียดปัญหา");
      return;
    }

    await addDoc(reportsRef, {
      building,
      floor,
      room,
      pcNumber,
      problem,
      status: "เสีย",
      createdAt: serverTimestamp()
    });

    alert("แจ้งปัญหาเรียบร้อยแล้ว");

    setProblem("");
    setStatus("ใช้งานไม่ได้");
    checkStatus();
  };

  return (
    <div className="container">
      <h2>ตรวจสอบสถานะเครื่อง</h2>

      <input
        placeholder="ชื่ออาคาร"
        value={building}
        onChange={(e) => setBuilding(e.target.value)}
      />

      <input
        placeholder="ชั้น"
        value={floor}
        onChange={(e) => setFloor(e.target.value)}
      />

      <input
        placeholder="ห้อง"
        value={room}
        onChange={(e) => setRoom(e.target.value)}
      />

      <input
        placeholder="เลขที่เครื่อง"
        value={pcNumber}
        onChange={(e) => setPcNumber(e.target.value)}
      />

      <button onClick={checkStatus}>
        ตรวจสอบสถานะ
      </button>

      <h3>
        สถานะเครื่อง:{" "}
        <span
          className={
            status === "ใช้งานได้"
              ? "status-green"
              : status === "ใช้งานไม่ได้"
              ? "status-red"
              : ""
          }
        >
          {status}
        </span>
      </h3>

      <hr />

      <h3>แจ้งปัญหา</h3>

      <textarea
        placeholder="กรอกรายละเอียดปัญหา เช่น เปิดไม่ติด / จอฟ้า / เมาส์เสีย"
        value={problem}
        onChange={(e) => setProblem(e.target.value)}
      />

      <button onClick={reportProblem}>
        แจ้งปัญหา
      </button>

      <hr />

      <h3>ประวัติการแจ้ง</h3>

      {history.length === 0 && (
        <p style={{ color: "#666" }}>ยังไม่มีประวัติการแจ้ง</p>
      )}

      {history.map((item, index) => (
        <div key={index} className="history-card">
          <p><strong>อาคาร:</strong> {item.building}</p>
          <p><strong>ห้อง:</strong> {item.room}</p>
          <p><strong>เครื่องที่:</strong> {item.pcNumber}</p>
          <p><strong>ปัญหา:</strong> {item.problem}</p>
          <p>
            <strong>วันที่:</strong>{" "}
            {item.createdAt?.toDate().toLocaleString("th-TH")}
          </p>
        </div>
      ))}
    </div>
  );
}
