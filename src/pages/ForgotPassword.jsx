import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!email) {
    alert("Please enter email");
    return;
  }

  alert(`Verification code sent to ${email}`);

  // AFTER backend success
  navigate("/verify-email");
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
          <h2 className="auth-title">FORGOT PASSWORD</h2>

          {/* Subline */}
          <p style={{ fontSize: "20px", color: "black", marginBottom: "20px" }}>
            Enter your email address to receive a verification code
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="form-content">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button className="main-btn" type="submit">
  Send Verification Code
</button>
          </form>

          {/* Back to Login with arrow */}
          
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
