import React from "react";
import "./Footer.css";

const SUPPORTERS = [
  "Omidyar Network",
  "Bill & Melinda Gates",
  "Tata Trusts",
  "The Skoll Foundation",
  "National Health Mission",
];

const USEFUL_LINKS = [
  "Home",
  "Our People",
  "About Us",
  "Our Impact",
  "Financials",
  "DIGIT Sandbox",
  "Contact Us",
];

function Footer() {
  return (
    <>
      {/* Supporters */}
      <section className="supporters">
        <h2 className="supporters-heading">
          Our <em>Supporters</em>
        </h2>
        <div className="supporters-logos">
          {SUPPORTERS.map((name) => (
            <span key={name} className="supporter-name">
              {name}
            </span>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="logo-e">e</span>
              <span className="logo-gov">GOV</span>
            </div>
            <p className="footer-tagline">
              Catalyzing digital transformation in public service delivery at
              speed &amp; scale.
            </p>
            <div className="footer-socials">
              {["f", "𝕏", "in", "▶"].map((icon, i) => (
                <a key={i} href="#!" className="social-icon">
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="footer-links-col">
            <p className="footer-col-heading">Useful Links</p>
            {USEFUL_LINKS.map((link) => (
              <a key={link} href="#!" className="footer-link">
                {link}
              </a>
            ))}
          </div>

          {/* Subscribe */}
          <div className="footer-subscribe-col">
            <p className="footer-col-heading">Subscribe Now</p>
            <p className="footer-subscribe-text">
              Receive regular updates of our monthly newsletter DOT — in your
              inbox.
            </p>
            <div className="subscribe-form">
              <input
                type="email"
                placeholder="Your email address"
                className="subscribe-input"
              />
              <button className="subscribe-btn">›</button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <span>© 2026, eGov. All Rights Reserved.</span>
          <div className="footer-bottom-links">
            <a href="#!">Privacy Policy</a>
            <a href="#!">Terms and Conditions</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
