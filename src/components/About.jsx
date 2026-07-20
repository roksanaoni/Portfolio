import React from 'react';

export default function About() {
  return (
    <>
      <style>{`
        .about-section { padding: 5rem 5rem; background: var(--bg2); }
        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        @media (max-width: 768px) {
          .about-section { padding: 4rem 1.5rem; }
          .about-grid { grid-template-columns: 1fr; gap: 2rem; }
        }
        @media (max-width: 480px) {
          .about-section { padding: 3rem 1.25rem; }
        }
      `}</style>

      <section id="about" className="about-section">
        <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '0.5rem' }}>
          01 — About
        </div>
        <h2 style={{ fontFamily: 'var(--ff-head)', fontSize: '2rem', fontWeight: 700, color: 'var(--text)', marginBottom: '3rem' }}>
          Who I Am
        </h2>

        <div className="about-grid">
          <div>
            {[
              "I'm a Computer Science & Engineering student at Green University of Bangladesh with a strong passion for web development and machine learning. I enjoy turning ideas into clean, functional digital experiences.",
              "I seek opportunities to create innovative solutions in dynamic, collaborative environments — always learning, always building.",
              "Beyond code, I've served as a volunteer organizer at Bissho Shahitto Kendro, managing book programs and leading teams — sharpening my leadership and communication skills.",
            ].map((text, i) => (
              <p key={i} style={{ color: 'var(--muted)', fontSize: 14.5, marginBottom: '1rem', lineHeight: 1.85 }}>{text}</p>
            ))}
          </div>

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12, marginTop: '0.5rem' }}>
            {[
              { label: 'Email', value: 'roksanaoni9@gmail.com', href: 'mailto:roksanaoni9@gmail.com' },
              { label: 'Phone', value: '+8801767591727' },
              { label: 'Location', value: 'Dhaka, Bangladesh' },
              { label: 'Cert', value: 'Web Dev Level 3 — Pencil Box' },
            ].map(({ label, value, href }) => (
              <li key={label} style={{ fontSize: 13, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <strong style={{ color: 'var(--text)', minWidth: 70 }}>{label}</strong>
                {href ? <a href={href} style={{ color: 'var(--accent)' }}>{value}</a> : value}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
