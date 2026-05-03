import React from "react";
import "./StatsBanner.css";

function StatsBanner() {
  return (
    <section className="stats-banner">
      <div className="stats-bg" />
      <div className="stats-content">
        <h2 className="stats-big-number">1,000,000,100+</h2>
        <p className="stats-subtitle">
          Citizens availing public services through eGov's Digital Public Goods (DPG)
        </p>
        <div className="stats-row">
          <div className="stat-item">
            <p className="stat-value">1.1 Billion+</p>
            <p className="stat-label">Public services delivered</p>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <p className="stat-value">50+ partners</p>
            <p className="stat-label">From technology, governments and NGOs</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default StatsBanner;
