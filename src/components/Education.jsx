import React from "react";

const items = [
  {
    date: "2022 — 2026",
    title: "BSc in Computer Science & Engineering",
    sub: "Green University of Bangladesh",
    desc: "Studying core CS fundamentals including algorithms, data structures, databases, machine learning, and full-stack web development.",
    bullets: [],
  },
  {
    date: "Completed",
    title: "Complete Web Development Course — Level 3",
    sub: "Pencil Box",
    desc: "Comprehensive training in modern web development covering HTML, CSS, JavaScript, React, Node.js and more.",
    bullets: [],
  },
  {
    date: "Jan 2025",
    title: "Volunteer Organizer",
    sub: "Bissho Shahitto Kendro · Bangla Motor, Dhaka",
    desc: "",
    bullets: [
      "Managed the book lending program for children — distributed books weekly and tracked returns.",
      "Coordinated with a team of volunteers, enhancing leadership and teamwork abilities.",
      "Monitored book usage and feedback for continuous improvement.",
    ],
  },
];

export default function Education() {
  return (
    <>
      <style>{`
        .education-section { padding: 5rem 5rem; background: var(--bg); }
        .edu-item {
          display: grid;
          grid-template-columns: 140px 1fr;
          gap: 2rem;
          padding-bottom: 2rem;
        }
        @media (max-width: 768px) {
          .education-section { padding: 4rem 1.5rem; }
          .edu-item { grid-template-columns: 1fr; gap: 0.5rem; }
        }
        @media (max-width: 480px) {
          .education-section { padding: 3rem 1.25rem; }
        }
      `}</style>
      <section id="education" className="education-section">
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "var(--accent)",
            marginBottom: "0.5rem",
          }}
        >
          04 — Background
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
          Education & Experience
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {items.map((item, i) => (
            <div
              key={i}
              className="edu-item"
              style={{
                borderBottom:
                  i < items.length - 1 ? "0.5px solid var(--border)" : "none",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: "var(--accent)",
                  paddingTop: 3,
                  letterSpacing: "0.05em",
                }}
              >
                {item.date}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 15,
                    fontWeight: 500,
                    color: "var(--text)",
                    marginBottom: 3,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: "var(--muted)",
                    marginBottom: 8,
                  }}
                >
                  {item.sub}
                </div>
                {item.desc && (
                  <p
                    style={{
                      fontSize: 13,
                      color: "var(--muted)",
                      lineHeight: 1.75,
                    }}
                  >
                    {item.desc}
                  </p>
                )}
                {item.bullets.length > 0 && (
                  <ul
                    style={{
                      listStyle: "none",
                      fontSize: 13,
                      color: "var(--muted)",
                      lineHeight: 1.75,
                    }}
                  >
                    {item.bullets.map((b, j) => (
                      <li key={j} style={{ marginBottom: 4 }}>
                        • {b}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
