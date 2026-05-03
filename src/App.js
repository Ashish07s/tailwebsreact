import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StatsBanner from "./components/StatsBanner";
import BoldApproaches from "./components/BoldApproaches";
import DigitSection from "./components/DigitSection";
import LatestSection from "./components/LatestSection";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <StatsBanner />
        <BoldApproaches />
        <DigitSection />
        <LatestSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
