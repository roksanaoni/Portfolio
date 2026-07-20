import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "3rem 2rem",
        borderTop: "0.5px solid rgba(232,201,126,0.15)",
        background: "var(--bg)",
      }}
    >
      <p style={{ fontSize: 13, color: "var(--muted)" }}>
        Designed & built with <span style={{ color: "var(--accent)" }}>♥</span>{" "}
        by Roksana Akter · 2025
      </p>
    </footer>
  );
}
