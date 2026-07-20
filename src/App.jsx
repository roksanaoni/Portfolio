import React, { useState, createContext, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export const ThemeContext = createContext();

export default function App() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.style.setProperty("--bg", "#0c0f1a");
      root.style.setProperty("--bg2", "#131728");
      root.style.setProperty("--bg3", "#1b2035");
      root.style.setProperty("--accent", "#e8c97e");
      root.style.setProperty("--accent2", "#f0a96b");
      root.style.setProperty("--text", "#eae8e0");
      root.style.setProperty("--muted", "#8a8fa8");
      root.style.setProperty("--border", "rgba(232, 201, 126, 0.15)");
      root.style.setProperty("--card", "rgba(255, 255, 255, 0.04)");
      root.style.setProperty("--nav-bg", "rgba(12,15,26,0.88)");
    } else {
      root.style.setProperty("--bg", "#f5f3ee");
      root.style.setProperty("--bg2", "#ede9e0");
      root.style.setProperty("--bg3", "#e4dfd3");
      root.style.setProperty("--accent", "#b5862a");
      root.style.setProperty("--accent2", "#c97a3a");
      root.style.setProperty("--text", "#1a1a1a");
      root.style.setProperty("--muted", "#5a5a6a");
      root.style.setProperty("--border", "rgba(120, 90, 30, 0.2)");
      root.style.setProperty("--card", "rgba(0, 0, 0, 0.04)");
      root.style.setProperty("--nav-bg", "rgba(245,243,238,0.92)");
    }
  }, [dark]);

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <Footer />
    </ThemeContext.Provider>
  );
}
