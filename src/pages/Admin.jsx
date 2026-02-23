import { useEffect, useState } from "react";
import { collection, getDocs, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";

export default function Admin() {
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const load = async () => {
      const snap = await getDocs(collection(db, "tickets"));
      setTickets(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    };
    load();
  }, []);

  const updateStatus = async (id, status) => {
    await updateDoc(doc(db, "tickets", id), { status });
    setTickets(tickets.map(t =>
      t.id === id ? { ...t, status } : t
    ));
  };

  return (
    <div className="card">
      <h2>👨‍🔧 Admin Dashboard</h2>

      {tickets.map(t => (
        <div key={t.id} className="ticket">
          <b>{t.machineId}</b> — {t.name}

          <select
            value={t.status}
            onChange={e => updateStatus(t.id, e.target.value)}
          >
            <option value="pending">แจ้งแล้ว</option>
            <option value="fixing">กำลังซ่อม</option>
            <option value="done">ใช้งานได้</option>
          </select>
        </div>
      ))}
    </div>
  );
}
