import React, { useState } from "react";
import "./BoldApproaches.css";

const PROBLEMS = ["Public Health", "Public Finance", "Local Governance", "Water & Sanitation"];

const STATS = {
  "Public Health": { num: "210+", label: "Cities LIVE with PROMISE across India", color: "#1a1a2e", btnColor: "#f47920" },
  "Public Finance": { num: "₹2Bn+", label: "Transactions processed on the platform", color: "#4a90d9", btnColor: "#fff" },
  "Local Governance": { num: "1500+", label: "ULBs onboarded on digital platforms", color: "#2c7a4b", btnColor: "#fff" },
  "Water & Sanitation": { num: "80%", label: "Improvement in reporting accuracy", color: "#6c3483", btnColor: "#fff" },
};

function BoldApproaches() {
  const [active, setActive] = useState("Public Health");
  const stat = STATS[active];

  return (
    <section className="bold">
      <div className="bold-left">
        <p className="bold-eyebrow">Big problems need</p>
        <h2 className="bold-heading">bold approaches</h2>
        <div className="bold-tabs">
          {PROBLEMS.map((p) => (
            <button
              key={p}
              className={`bold-tab ${active === p ? "bold-tab--active" : ""}`}
              onClick={() => setActive(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="bold-right">
        <div className="bold-card" style={{ background: stat.color }}>
          <p className="bold-card-num">{stat.num}</p>
          <p className="bold-card-label">{stat.label}</p>
          <button
            className="bold-card-btn"
            style={{ color: stat.color, background: stat.btnColor }}
          >
            Know More →
          </button>
        </div>

        <div className="bold-card bold-card--blue">
          <p className="bold-card-num">2 Bn</p>
          <p className="bold-card-label">Cumulative transactions on the platform</p>
          <button className="bold-card-btn bold-card-btn--dark">Read Now →</button>
        </div>
      </div>
    </section>
  );
}

export default BoldApproaches;
