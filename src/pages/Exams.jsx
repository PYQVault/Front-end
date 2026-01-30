import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Exams.css";
import logo from "../assets/logo.png";

function Exam() {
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
      {/* ================= TOP BAR ================= */}
      <div className="home-section">
        <div className="top-bar">
          {/* LOGO */}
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

          {/* LOGIN BOX */}
          <div
            className="login-box"
            onClick={() => navigate("/login")}
            style={{ cursor: "pointer" }}
          >
            LOGIN / SIGN UP
          </div>
        </div>

        {/* ================= PAGE TITLE ================= */}
        <h1 className="exam-heading">SELECT YOUR EXAM</h1>

        {/* ================= EXAM OPTIONS ================= */}
        <div className="exam-box-wrapper">
          {/* CUET PG (ACTIVE) */}
          <div
            className="exam-box active"
            onClick={() => navigate("/exam/cuet-pg/streams")}
          >
            <h2>CUET PG</h2>
            <p>
              Common University Entrance Test for admission to postgraduate
              programs in central and participating universities across India.
            </p>
          </div>

          {/* CUET UG (COMING SOON) */}
          <div className="exam-box disabled">
            <h2>CUET UG</h2>
            <p>
              Common University Entrance Test for admission to undergraduate
              programs in central and participating universities across India.
            </p>
            <span className="coming-soon">Coming Soon →</span>
          </div>

          {/* UGC NET (COMING SOON) */}
          <div className="exam-box disabled">
            <h2>UGC NET</h2>
            <p>
              National level examination to determine eligibility for Assistant
              Professor and JRF in Indian universities and colleges.
            </p>
            <span className="coming-soon">Coming Soon →</span>
          </div>
        </div>
      </div>

      {/* ================= FOOTER ================= */}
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

export default Exam;
