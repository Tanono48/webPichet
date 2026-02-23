import { useState } from "react";
import {
  addDoc,
  collection,
  serverTimestamp,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";

export default function Report() {
  const [form, setForm] = useState({
    name: "",
    building: "",
    floor: "",
    room: "",
    machineId: "",
    deviceType: "Computer",
    detail: "",
    reportedAt: "",
  });

  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const navigate = useNavigate();

  const submit = async () => {
    // Basic validation
    if (!form.name || !form.machineId) {
      alert("กรุณากรอก ชื่อผู้แจ้ง และ หมายเลขเครื่อง");
      return;
    }

    setLoading(true);

    try {
      // Prevent duplicate open tickets for same machine
      const q = query(
        collection(db, "tickets"),
        where("machineId", "==", form.machineId),
        where("status", "in", ["pending", "fixing"])
      );

      const snap = await getDocs(q);
      if (!snap.empty) {
        alert("⚠️ เครื่องนี้มีการแจ้งปัญหาอยู่แล้ว (รอดำเนินการ/กำลังซ่อม)");
        setLoading(false);
        return;
      }

      await addDoc(collection(db, "tickets"), {
        name: form.name,
        building: form.building || null,
        floor: form.floor || null,
        room: form.room || null,
        machineId: form.machineId,
        deviceType: form.deviceType,
        detail: form.detail || "",
        status: "pending",
        reportedAt: form.reportedAt ? new Date(form.reportedAt) : serverTimestamp(),
        createdAt: serverTimestamp(),
      });

      setDone(true);
      setLoading(false);

      // show confirmation briefly then navigate to status view for the machine
      setTimeout(() => navigate(`/status/${encodeURIComponent(form.machineId)}`), 1400);
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาดในการส่งข้อมูล โปรดลองอีกครั้ง");
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2>🛠 แจ้งปัญหาคอมพิวเตอร์</h2>

      {done ? (
        <p className="success">✅ แจ้งปัญหาเรียบร้อยแล้ว</p>
      ) : (
        <>
          <input
            placeholder="ชื่อผู้แจ้ง"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="อาคาร/ตึก"
            value={form.building}
            onChange={(e) => setForm({ ...form, building: e.target.value })}
          />

          <input
            placeholder="ชั้น"
            value={form.floor}
            onChange={(e) => setForm({ ...form, floor: e.target.value })}
          />

          <input
            placeholder="เลขห้อง"
            value={form.room}
            onChange={(e) => setForm({ ...form, room: e.target.value })}
          />

          <input
            placeholder="หมายเลขเครื่อง"
            value={form.machineId}
            onChange={(e) => setForm({ ...form, machineId: e.target.value })}
          />

          <select
            value={form.deviceType}
            onChange={(e) => setForm({ ...form, deviceType: e.target.value })}
          >
            <option>Computer</option>
            <option>Notebook</option>
            <option>Printer</option>
            <option>Other</option>
          </select>

          <input
            type="datetime-local"
            value={form.reportedAt}
            onChange={(e) => setForm({ ...form, reportedAt: e.target.value })}
          />

          <textarea
            placeholder="รายละเอียดปัญหา"
            value={form.detail}
            onChange={(e) => setForm({ ...form, detail: e.target.value })}
          />

          <button disabled={loading} onClick={submit}>
            {loading ? "กำลังส่ง..." : "ส่งแจ้งปัญหา"}
          </button>
        </>
      )}
    </div>
  );
}
