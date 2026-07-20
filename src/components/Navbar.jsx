import React, { useState, useContext } from "react";
import { ThemeContext } from "../App";

const navItems = ["About", "Skills", "Projects", "Education", "Contact"];

export default function Navbar() {
  const [hovered, setHovered] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { dark, setDark } = useContext(ThemeContext);

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <style>{`
        .nav-container {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 1rem 3rem;
          background: var(--nav-bg);
          backdrop-filter: blur(12px);
          border-bottom: 0.5px solid var(--border);
          transition: padding 0.3s, background 0.3s;
        }
        .nav-logo {
          font-family: var(--ff-head); font-size: 1.25rem;
          color: var(--accent); letter-spacing: 0.02em; cursor: pointer;
        }
        .nav-links {
          display: flex; gap: 2rem; list-style: none;
        }
        .nav-link {
          color: var(--muted); font-size: 13px;
          letter-spacing: 0.05em; text-transform: uppercase;
          transition: color 0.2s; cursor: pointer;
        }
        .nav-link:hover { color: var(--accent); }
        .theme-btn {
          background: none; border: 0.5px solid var(--border);
          border-radius: 20px; padding: 6px 14px; cursor: pointer;
          font-size: 12px; color: var(--muted); letter-spacing: 0.05em;
          transition: all 0.2s; font-family: var(--ff-body);
          display: flex; align-items: center; gap: 6px;
        }
        .theme-btn:hover { border-color: var(--accent); color: var(--accent); }
        .hamburger {
          display: none; flex-direction: column; gap: 5px;
          cursor: pointer; padding: 4px; background: none; border: none;
        }
        .hamburger span {
          width: 22px; height: 1.5px; background: var(--muted);
          transition: all 0.3s; display: block;
        }
        .mobile-menu {
          position: fixed; top: 60px; left: 0; right: 0; z-index: 99;
          background: var(--nav-bg); backdrop-filter: blur(12px);
          border-bottom: 0.5px solid var(--border);
          padding: 1.5rem 2rem; display: flex; flex-direction: column; gap: 1.25rem;
          transform: translateY(-120%); transition: transform 0.3s ease;
        }
        .mobile-menu.open { transform: translateY(0); }
        .mobile-menu .nav-link { font-size: 14px; }
        .nav-right { display: flex; align-items: center; gap: 1.5rem; }

        @media (max-width: 768px) {
          .nav-container { padding: 1rem 1.5rem; }
          .nav-links { display: none; }
          .hamburger { display: flex; }
        }
      `}</style>

      <nav className="nav-container">
        <div
          className="nav-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          RA
        </div>

        <div className="nav-right">
          <ul className="nav-links">
            {navItems.map((item) => (
              <li key={item}>
                <span className="nav-link" onClick={() => scrollTo(item)}>
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <button className="theme-btn" onClick={() => setDark(!dark)}>
            {dark ? "☀ Light" : "☾ Dark"}
          </button>

          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span
              style={{
                transform: menuOpen
                  ? "rotate(45deg) translate(4px, 4px)"
                  : "none",
              }}
            />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span
              style={{
                transform: menuOpen
                  ? "rotate(-45deg) translate(4px, -4px)"
                  : "none",
              }}
            />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {navItems.map((item) => (
          <span key={item} className="nav-link" onClick={() => scrollTo(item)}>
            {item}
          </span>
        ))}
      </div>
    </>
  );
}
