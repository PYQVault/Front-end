import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

export default function VerifyEmail() {
  const navigate = useNavigate();
  const [code, setCode] = useState(["", "", "", ""]);

  const handleChange = (e, idx) => {
  const value = e.target.value;

  // Only allow digits
  if (!/^\d*$/.test(value)) return;

  const newCode = [...code];
  newCode[idx] = value;
  setCode(newCode);

  if (value && idx < code.length - 1) {
    // Move to next input if a digit is entered
    document.getElementById(`digit-${idx + 1}`).focus();
  }
};

// Add a separate keyDown handler for backspace
const handleKeyDown = (e, idx) => {
  if (e.key === "Backspace") {
    if (!code[idx] && idx > 0) {
      // Move to previous input if current is empty
      document.getElementById(`digit-${idx - 1}`).focus();
    }
  }
};

  const handleVerify = () => {
  const otp = code.join("");

  if (otp.length !== 4) {
    alert("Please enter the complete 4-digit code");
    return;
  }

  // Later → verify OTP with backend here
  navigate("/reset-password");
};

  const handleResend = () => {
    alert("Verification code resent!");
  };

  return (
    <div className="home-section">
          {/* Top bar */}
          <div className="top-bar">
            <img src={logo} alt="Logo" className="logo" />
          </div>
      <div className="auth-wrapper">
        <div className="auth-card">
          <h2 className="auth-title">
            VERIFY YOUR EMAIL
          </h2>
          <p style={{ margin: "20px 0", color: "black" }}>
  Enter the 4 digit code sent to your email
</p>

          <div
  className="code-inputs"
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "8px",          // 👈 control spacing here
    marginBottom: "20px",
  }}
>
  {code.map((digit, idx) => (
    <input
  key={idx}
  id={`digit-${idx}`}
  type="text"
  maxLength="1"
  value={digit}
  onChange={(e) => handleChange(e, idx)}
  onKeyDown={(e) => handleKeyDown(e, idx)}
  style={{
    width: "40px",
    height: "40px",
    textAlign: "center",
    fontSize: "20px",
    border: "1px solid #333",
    borderRadius: "5px",
    backgroundColor: "white",
    color: "black",
  }}
/>
  ))}
</div>

          <button
            className="main-btn"
            style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
            onClick={handleVerify}
          >
            Verify
          </button>

          <p
            className="switch-link"
            style={{ textAlign: "center", cursor: "pointer", color: "#2575fc" }}
            onClick={handleResend}
          >
            Resend code
          </p>
        </div>
      </div>
    </div>
  );
}
