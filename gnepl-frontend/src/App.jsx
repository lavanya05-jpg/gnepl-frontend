import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stats from "./components/Stats";
import Solutions from "./components/Solutions";
import Advantage from "./components/Advantage";
import Technology from "./components/Technology";
import Sustainability from "./components/Sustainability";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-brand-dark min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Stats />
      <Solutions />
      <Advantage />
      <Technology />
      <Sustainability />
      <Footer />
    </div>
  );
}

export default App;
