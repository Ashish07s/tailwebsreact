import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-eyebrow">
          20 years of digital transformation in public service delivery
        </p>
        <h1 className="hero-heading">
          It's <span className="hero-highlight">possible.</span>
        </h1>
        <p className="hero-description">
          Catalysts. Ecosystem enablers. Problem Solvers. At eGov, we're driven
          by the power of open digital infrastructure and ecosystems to enable
          governments deliver accessible, inclusive and transparent services to
          every citizen.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary">Our Approach</button>
          <button className="btn btn-outline">Our Impact</button>
        </div>
      </div>

      <div className="hero-image-wrap">
        <img
          src="https://ashish07s.github.io/tailwebs/img/homepage.png"
          alt="Citizens using digital services"
          className="hero-image"
        />
        <div className="hero-image-overlay" />
      </div>
    </section>
  );
}

export default Hero;
