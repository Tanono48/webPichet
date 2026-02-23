import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth, db } from "./firebase";
import { doc, getDoc } from "firebase/firestore";

export default function ProtectedRoute({ children, role }) {
  const [allow, setAllow] = useState(null);

  useEffect(() => {
    const check = async () => {
      if (!auth.currentUser) return setAllow(false);

      const snap = await getDoc(doc(db, "users", auth.currentUser.uid));
      setAllow(snap.data()?.role === role);
    };
    check();
  }, [role]);



  if (allow === null) return <p>Loading...</p>;
  return allow ? children : <Navigate to="/login" />;
}
