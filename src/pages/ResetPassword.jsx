import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function ResetPassword() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    alert("Password reset successful");
    navigate("/login");
  };

  return (
    <div className="home-section">
      {/* Top bar */}
      <div className="top-bar">
        <img src={logo} alt="Logo" className="logo" />
      </div>

      <div className="auth-wrapper">
        <div className="auth-card">
          {/* Heading */}
          <h2 className="auth-title">RESET PASSWORD</h2>

          {/* Subline */}
          <p style={{ fontSize: "20px", color: "black", marginBottom: "20px" }}>
            Enter your new password below
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="form-content">
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button className="main-btn" type="submit">
              Reset Password
            </button>
          </form>

          {/* Back to Login */}
          <p
            className="switch-link"
            onClick={() => navigate("/login")}
          >
            ← Back to Login
          </p>
        </div>
      </div>
    </div>
  );
}
