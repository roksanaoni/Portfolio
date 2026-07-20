import React, { useState } from "react";

export default function Contact() {
  const [hov, setHov] = useState(false);

  return (
    <>
      <style>{`
        .contact-section { padding: 5rem 5rem; background: var(--bg2); text-align: center; }
        @media (max-width: 768px) { .contact-section { padding: 4rem 1.5rem; } }
        @media (max-width: 480px) { .contact-section { padding: 3rem 1.25rem; } }
      `}</style>
      <section id="contact" className="contact-section">
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "0.5rem",
          }}
        >
          05 — Contact
        </div>
        <h2
          style={{
            fontFamily: "var(--ff-head)",
            fontSize: "2rem",
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: "1rem",
          }}
        >
          Let's Work Together
        </h2>
        <p
          style={{
            color: "var(--muted)",
            maxWidth: 480,
            margin: "0 auto 2rem",
            fontSize: 14,
          }}
        >
          I'm open to internships, collaborations, and exciting projects. Feel
          free to reach out!
        </p>
        <a
          href="mailto:roksanaoni9@gmail.com"
          onMouseEnter={() => setHov(true)}
          onMouseLeave={() => setHov(false)}
          style={{
            display: "inline-block",
            background: "var(--accent)",
            color: "#0c0f1a",
            padding: "12px 32px",
            borderRadius: 6,
            fontFamily: "var(--ff-body)",
            fontSize: 14,
            fontWeight: 500,
            letterSpacing: "0.04em",
            opacity: hov ? 0.85 : 1,
            transition: "opacity 0.2s",
          }}
        >
          Say Hello →
        </a>
      </section>
    </>
  );
}
