import React, { useState, useEffect } from "react";
import "./Navbar.css";

const NAV_LINKS = [
  "About Us",
  "Areas of work",
  "Products & Solutions",
  "Our Platform",
  "Ecosystem",
  "Resources",
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top bar */}
      <div className="topbar">
        <div className="topbar-links">
          <span>Events</span>
          <span>Contact us</span>
          <span className="topbar-lang">🌐 ENG ▾</span>
        </div>
      </div>

      {/* Main nav */}
      <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="navbar-logo">
          <span className="logo-e">e</span>
          <span className="logo-gov">GOV</span>
          <span className="logo-tag">FOUNDATION</span>
        </div>

        <ul className="navbar-links">
          {NAV_LINKS.map((link) => (
            <li key={link}>
              <a href="#!">{link} ▾</a>
            </li>
          ))}
        </ul>

        <button className="navbar-search" aria-label="Search">
          🔍
        </button>
      </nav>
    </>
  );
}

export default Navbar;
