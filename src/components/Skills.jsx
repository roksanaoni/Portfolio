import React, { useState } from "react";

const skillData = [
  { cat: "Languages", tags: ["C", "C++", "Python", "JavaScript", "Java"] },
  {
    cat: "Front-End",
    tags: ["HTML5", "CSS3", "React", "Tailwind CSS", "Bootstrap", "ES6"],
  },
  {
    cat: "Back-End & DB",
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Firebase",
      "MySQL",
      "PostgreSQL",
    ],
  },
  {
    cat: "ML / AI",
    tags: ["Machine Learning", "Deep Learning", "NLP", "Neural Networks"],
  },
  {
    cat: "Tools & Extra",
    tags: ["Figma", "Canva", "WordPress", "CapCut", "Git"],
  },
  {
    cat: "Soft Skills",
    tags: ["Quick Learning", "Deadline Management", "Attention to Detail"],
  },
];

function SkillCard({ cat, tags }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: "var(--card)",
        border: `0.5px solid ${hov ? "rgba(232,201,126,0.35)" : "var(--border)"}`,
        borderRadius: 10,
        padding: "1.25rem 1.5rem",
        transform: hov ? "translateY(-3px)" : "translateY(0)",
        transition: "border-color 0.2s, transform 0.2s",
      }}
    >
      <div
        style={{
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: "0.12em",
          color: "var(--accent)",
          marginBottom: "0.6rem",
        }}
      >
        {cat}
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {tags.map((tag) => (
          <span
            key={tag}
            style={{
              background: "rgba(232,201,126,0.08)",
              color: "var(--text)",
              fontSize: 12,
              padding: "3px 10px",
              borderRadius: 20,
              border: "0.5px solid var(--border)",
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <>
      <style>{`
        .skills-section { padding: 5rem 5rem; background: var(--bg); }
        @media (max-width: 768px) { .skills-section { padding: 4rem 1.5rem; } }
        @media (max-width: 480px) { .skills-section { padding: 3rem 1.25rem; } }
      `}</style>
      <section id="skills" className="skills-section">
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "0.5rem",
          }}
        >
          02 — Skills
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
          What I Work With
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {skillData.map((s) => (
            <SkillCard key={s.cat} {...s} />
          ))}
        </div>
      </section>
    </>
  );
}
