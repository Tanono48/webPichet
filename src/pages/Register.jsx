import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import { TextField, Button, Container, Paper } from "@mui/material";
import { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    await createUserWithEmailAndPassword(auth, email, password);
    navigate("/login");
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ p:4, mt:8 }}>
        <h2>สมัครสมาชิก</h2>
        <TextField fullWidth label="Email" onChange={e=>setEmail(e.target.value)} />
        <TextField fullWidth label="Password" type="password" sx={{ mt:2 }}
          onChange={e=>setPassword(e.target.value)} />
        <Button fullWidth variant="contained" sx={{ mt:3 }} onClick={register}>
          Register
        </Button>
      </Paper>
    </Container>
  );
}
