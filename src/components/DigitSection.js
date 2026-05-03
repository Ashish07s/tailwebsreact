import React from "react";
import "./DigitSection.css";

const DOTS = ["#f47920", "#4a90d9", "#2ecc71", "#e74c3c"];

function DigitSection() {
  return (
    <section className="digit">
      <div className="digit-content">
        <div className="digit-brand">
          <div className="digit-dots">
            {DOTS.map((c, i) => (
              <span key={i} className="digit-dot" style={{ background: c }} />
            ))}
          </div>
          <span className="digit-name">DIGIT</span>
          <span className="digit-by">by eGov Foundation</span>
        </div>

        <p className="digit-eyebrow">Our open source</p>
        <h2 className="digit-heading">
          technology-for-good
          <br />
          platform
        </h2>
        <p className="digit-description">
          DIGIT, short for Digital Infrastructure for Governance, Inclusion and
          Transformation is eGov's open-source platform with reusable building
          blocks and shared data registries that can be used to build solutions
          in multiple sectors.
        </p>
        <button className="digit-btn">Explore the platform →</button>
      </div>

      <div className="digit-image-wrap">
        <img
          src="https://ashish07s.github.io/tailwebs/img/ingside.webp"
          alt="Person using platform"
          className="digit-image"
        />
      </div>
    </section>
  );
}

export default DigitSection;
