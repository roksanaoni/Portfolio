import React, { useState } from "react";

const projects = [
  {
    num: "Project 01",
    name: "Multi-lingual Fake News Detector",
    desc: "A hybrid fake news detection system combining ML models with Google Fact Check API. Supports multilingual NLP preprocessing to detect fake and real news across multiple languages.",
    tags: ["Python", "Machine Learning", "NLP", "Streamlit"],
    github: "https://github.com/roksanaoni/Fake_News_detection",
  },
  {
    num: "Project 02",
    name: "Coffee Shop SQL Case Study",
    desc: "Built a relational coffee delivery database and performed data analysis using SQL. Analyzed customer orders, delivery performance, and time-based trends using advanced queries.",
    tags: ["SQL", "PostgreSQL", "MySQL", "Database Design"],
    github: "https://github.com/roksanaoni/Coffee-shope",
  },
  {
    num: "Project 03",
    name: "QR Code Generator",
    desc: "Developed a QR Code Generator using Python. Encodes text and URLs into scannable QR codes and saves them as PNG/JPG image files using qrcode and Pillow libraries.",
    tags: ["Python", "QRCode", "Pillow"],
    github: "https://github.com/roksanaoni/OR-Code-generator",
  },
  {
    num: "Project 04",
    name: "Gramer Arot",
    desc: "Gramer Arot is a responsive e-commerce web application for purchasing fresh agricultural products online. I developed the frontend using React.js, HTML, CSS, JavaScript, Tailwind CSS, JSON, and REST APIs, focusing on responsive design, product pages, shopping cart, and a smooth user experience",
    tags: ["SQL", "PostgreSQL", "MySQL", "Database Design"],
    github: "https://github.com/roksanaoni/GramerArot",
  },
];

function ProjectCard({ num, name, desc, tags, github }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "var(--bg3)",
        border: `0.5px solid ${hov ? "rgba(232,201,126,0.3)" : "var(--border)"}`,
        borderRadius: 12,
        padding: "1.75rem",
        transform: hov ? "translateY(-4px)" : "translateY(0)",
        transition: "border-color 0.2s, transform 0.2s",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: "linear-gradient(90deg, #e8c97e, #f0a96b)",
          opacity: hov ? 1 : 0,
          transition: "opacity 0.2s",
        }}
      />
      <div
        style={{
          fontSize: 11,
          color: "var(--accent)",
          letterSpacing: "0.1em",
          marginBottom: "0.75rem",
        }}
      >
        {num}
      </div>
      <div
        style={{
          fontFamily: "var(--ff-head)",
          fontSize: "1.15rem",
          color: "var(--text)",
          marginBottom: "0.75rem",
        }}
      >
        {name}
      </div>
      <p
        style={{
          fontSize: 13,
          color: "var(--muted)",
          lineHeight: 1.75,
          marginBottom: "1.25rem",
        }}
      >
        {desc}
      </p>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 6,
          marginBottom: "1.25rem",
        }}
      >
        {tags.map((t) => (
          <span
            key={t}
            style={{
              fontSize: 11,
              padding: "3px 9px",
              borderRadius: 20,
              background: "rgba(255,255,255,0.05)",
              color: "var(--muted)",
              border: "0.5px solid rgba(255,255,255,0.08)",
            }}
          >
            {t}
          </span>
        ))}
      </div>
      <a
        href={github}
        target="_blank"
        rel="noreferrer"
        style={{
          fontSize: 12,
          color: "var(--accent)",
          letterSpacing: "0.04em",
        }}
      >
        GitHub →
      </a>
    </div>
  );
}

export default function Projects() {
  return (
    <>
      <style>{`
        .projects-section { padding: 5rem 5rem; background: var(--bg2); }
        @media (max-width: 768px) { .projects-section { padding: 4rem 1.5rem; } }
        @media (max-width: 480px) { .projects-section { padding: 3rem 1.25rem; } }
      `}</style>
      <section id="projects" className="projects-section">
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "0.5rem",
          }}
        >
          03 — Projects
        </div>
        <h2
          style={{
            fontFamily: "var(--ff-head)",
            fontSize: "2rem",
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: "3rem",
          }}
        >
          What I've Built
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {projects.map((p) => (
            <ProjectCard key={p.num} {...p} />
          ))}
        </div>
      </section>
    </>
  );
}
