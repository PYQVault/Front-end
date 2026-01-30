import React from "react";
import { auth } from "../firebase/firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Welcome to Dashboard 🎉</h1>
      <p>You are logged in successfully.</p>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}
