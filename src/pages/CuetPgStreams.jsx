import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./CuetPgStreams.css";
import logo from "../assets/logo.png";

function CuetPgStreams() {
  const navigate = useNavigate();
    const [query, setQuery] = useState("");
  
    /* ---------------- SEARCH DATA ---------------- */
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
  
    /* -------- FLATTEN DATA FOR SUGGESTIONS -------- */
    const searchableItems = searchData.flatMap((item) =>
      item.years.map((year) => ({
        label: `${item.exam} / ${item.stream} / ${item.subject} / ${year}`,
      }))
    );

  return (
    <>
      {/* TOP SECTION */}
      <div className="streams-section">
        <div className="top-bar">
          <img src={logo} alt="Logo" className="logo" />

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
                  .filter((item) =>
                    item.label.toLowerCase().includes(query.toLowerCase())
                  )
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

          <div
            className="login-box"
            onClick={() => navigate("/login")}
          >
            LOGIN / SIGN UP
          </div>
        </div>

        {/* PAGE TITLE */}
        <h1 className="streams-title">SELECT YOUR STREAM - SUBJECT</h1>

        {/* STREAMS */}
        <div className="streams-wrapper">

          {/* SCIENCE STREAM */}
          <div className="stream-card active">
            <h2>SCIENCE</h2>

            <div
              className="subject-card"
              onClick={() => navigate("/login")}
            >
              Agricultural Science
            </div>
          </div>

          {/* LANGUAGE STREAM */}
          <div className="stream-card active">
            <h2>LANGUAGE</h2>

            <div
              className="subject-card"
              onClick={() => navigate("/login")}
            >
              English
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER */}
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

export default CuetPgStreams;
