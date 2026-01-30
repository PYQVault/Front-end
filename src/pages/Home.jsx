import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";

import logo from "../assets/logo.png";
import leftImg from "../assets/left.png";
import rightImg from "../assets/right.png";
import step1 from "../assets/steps/step1.png";
import step2 from "../assets/steps/step2.png";
import step3 from "../assets/steps/step3.png";
import step4 from "../assets/steps/step4.png";
import step5 from "../assets/steps/step5.png";

function Home() {
  const navigate = useNavigate();
  const [activeCard, setActiveCard] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [query, setQuery] = useState("");

  // Step images
  const steps = [
    { id: 1, img: step1 },
    { id: 2, img: step2 },
    { id: 3, img: step3 },
    { id: 4, img: step4 },
    { id: 5, img: step5 },
  ];

  // Search data
  const searchData = [
    {
      exam: "CUET PG",
      stream: "Science",
      subject: "Agricultural Science",
      years: [2025, 2024, 2023, 2022],
    },
    {
      exam: "CUET PG",
      stream: "Language",
      subject: "English",
      years: [2025, 2024, 2023, 2022],
    },
  ];

  // Flatten search data for suggestions
  const searchableItems = searchData.flatMap(item =>
    item.years.map(year => ({
      label: `${item.exam} / ${item.stream} / ${item.subject} / ${year}`,
    }))
  );

  return (
    <>
      {/* SECTION 1: HOME / TOP BAR */}
      <div className="home-section">
        <div className="top-bar">
          <img src={logo} alt="Logo" className="logo" />

          {/* SEARCH BOX */}
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search exam / subject / year"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            {query && (
              <div className="suggestions">
                {searchableItems
                  .filter(item => item.label.toLowerCase().includes(query.toLowerCase()))
                  .map((item, index) => (
                    <div
                      key={index}
                      className="suggestion-item"
                      onClick={() => navigate("/login")}
                    >
                      {item.label}
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* LOGIN BOX */}
          <div
            className="login-box"
            onClick={() => navigate("/login")}
            style={{ cursor: "pointer" }}
          >
            LOGIN / SIGN UP
          </div>
        </div>

        {/* CENTER CONTENT */}
        <div className="center-content">
          <img src={leftImg} alt="left" className="side-img left-img" />

          <div className="text-content">
            <h1 className="main-title">
              PRACTICE <br />
              PREVIOUS YEAR QUESTIONS FOR <br />
              COMPETITIVE EXAMS
            </h1>

            <h2 className="highlight-title">EXAM WISE & YEAR WISE</h2>

            <p className="tagline">
              Real PYQs • Smart Practice • Clear Explanations
            </p>

            <button
              className="start-btn"
              onClick={() => navigate("/exam")}
            >
              START PRACTICING
            </button>
          </div>

          <img src={rightImg} alt="right" className="side-img right-img" />
        </div>
      </div>

      {/* SECTION 2: WHY PYQVault */}
      <div className="why-section">
        <h2 className="why-title">WHY PYQVault?</h2>
        <div className="why-wrapper"></div>

        <div className="why-cards">
          <div
            className={`why-card ${activeCard === 1 ? "active" : ""}`}
            onClick={() => setActiveCard(1)}
          >
            <h3>📘 PYQs</h3>
            <p>Practice questions that actually appear in exams</p>
          </div>

          <div
            className={`why-card ${activeCard === 2 ? "active" : ""}`}
            onClick={() => setActiveCard(2)}
          >
            <h3>🎯 Exam-Focused</h3>
            <p>Designed for competitive exam preparation</p>
          </div>

          <div
            className={`why-card ${activeCard === 3 ? "active" : ""}`}
            onClick={() => setActiveCard(3)}
          >
            <h3>🧠 Clear Explanation</h3>
            <p>Understand why an answer is correct</p>
          </div>
        </div>
      </div>

      {/* SECTION 3: STEPS */}
      <div className="steps-section">
        <h2 className="steps-title">
          Prepare Smarter & Practice Better<br />
          Succeed in 5 Easy Steps
        </h2>

        <p className="steps-subtitle">
          Practice previous year questions the way exams demand
        </p>

        <div className="steps-carousel">
          {steps.map((step, index) => {
            const position = (index - activeStep + steps.length) % steps.length;

            return (
              <img
                key={step.id}
                src={step.img}
                className={`step-card pos-${position}`}
                onClick={() => setActiveStep(index)}
              />
            );
          })}
        </div>

        <div className="steps-dots">
          {steps.map((_, index) => (
            <span
              key={index}
              className={`dot ${activeStep === index ? "active" : ""}`}
            />
          ))}
        </div>
      </div>

      {/* SECTION 4: FINAL / FOOTER */}
      <div className="final-section">
        <button
          className="ready-btn"
          onClick={() => navigate("/exam")}
        >
          Ready to start your smart preparation ?
        </button>

        <p className="footer">
          <Link to="/contact">Contact</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/privacy">Privacy Policy</Link> |{" "}
          <Link to="/terms">Terms & Conditions</Link>
        </p>

        <p className="credit">© 2026 PYQVault</p>
      </div>
    </>
  );
}

export default Home;
