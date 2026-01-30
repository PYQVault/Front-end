import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import logo from "../assets/logo.png";

export default function Login() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="home-section">
      {/* Top bar */}
      <div className="top-bar">
        <img src={logo} alt="Logo" className="logo" />
      </div>

      {/* Auth Card */}
      <div className="auth-wrapper">
        <div className="auth-card">

          {/* Heading */}
          <h2 className="auth-title">
            {activeTab === "login" ? "LOGIN" : "SIGN UP"}
          </h2>

          {/* Tabs */}
          <div className="tab-switch">
            <div
              className={`tab-slider ${
                activeTab === "signup" ? "right" : ""
              }`}
            ></div>

            <button
              className={activeTab === "login" ? "active" : ""}
              onClick={() => setActiveTab("login")}
            >
              Login
            </button>

            <button
              className={activeTab === "signup" ? "active" : ""}
              onClick={() => setActiveTab("signup")}
            >
              Sign Up
            </button>
          </div>

          {/* Forms */}
          {activeTab === "login" ? (
            <LoginForm setActiveTab={setActiveTab} />
          ) : (
            <SignupForm setActiveTab={setActiveTab} />
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Login Form ---------------- */
function LoginForm({ setActiveTab }) {
  const navigate = useNavigate();
  return (
    <>
       <div className="form-content">
      <input type="email" placeholder="Email address" />
      <input type="password" placeholder="Password" />
       </div>

      {/* Forgot password clickable */}
      <p
  className="switch-link" // same class as used in your tabs
  onClick={() => navigate("/forgot-password")}
>
  Forgot password ?
</p>

      <button className="main-btn">Login</button>

      <p className="switch-text">
        Don’t have an account?{" "}
        <span
          className="switch-link"
          onClick={() => setActiveTab("signup")}
        >
          Sign Up
        </span>
      </p>
    </>
  );
}


/* ---------------- Signup Form ---------------- */
function SignupForm({ setActiveTab }) {
  return (
    <>
      <div className="form-content">
  <input type="text" placeholder="User Name" />
  <input type="email" placeholder="Email" />
  <input type="password" placeholder="Password" />
</div>

      <button className="main-btn">Sign Up</button>

      <p className="switch-text">
        Already have an account?{" "}
        <span
          className="switch-link"
          onClick={() => setActiveTab("login")}
        >
          Login
        </span>
      </p>
    </>
  );
}
