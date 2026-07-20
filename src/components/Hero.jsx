import React, { useState } from 'react';
import profileImg from '../assets/profile.jpg';

export default function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <>
      <style>{`
        .hero-section {
          min-height: 100vh;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          padding: 6rem 5rem 4rem;
          position: relative;
          overflow: hidden;
          gap: 2rem;
        }
        .hero-btn-group {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .hero-photo-wrap {
          display: flex;
          justify-content: center;
          align-items: center;
          animation: fadeIn 1.2s ease both;
        }
        .hero-photo-inner {
          position: relative;
          width: 340px;
          height: 420px;
        }
        @media (max-width: 900px) {
          .hero-section {
            grid-template-columns: 1fr;
            padding: 5rem 2rem 3rem;
            text-align: center;
          }
          .hero-photo-wrap { order: -1; }
          .hero-photo-inner { width: 220px; height: 270px; }
          .hero-btn-group { justify-content: center; }
        }
        @media (max-width: 480px) {
          .hero-section { padding: 4.5rem 1.25rem 2.5rem; }
          .hero-photo-inner { width: 180px; height: 220px; }
        }
      `}</style>

      <section id="home" className="hero-section">
        {/* Glow */}
        <div style={{
          position: 'absolute', top: -200, right: -200,
          width: 600, height: 600,
          background: 'radial-gradient(circle, rgba(232,201,126,0.07) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />

        {/* Text */}
        <div style={{ zIndex: 1 }}>
          <div style={{
            display: 'inline-block', fontSize: 11, letterSpacing: '0.15em',
            textTransform: 'uppercase', color: 'var(--accent)',
            border: '0.5px solid var(--accent)', padding: '4px 14px',
            borderRadius: 20, marginBottom: '1.5rem',
            animation: 'fadeUp 0.6s ease both',
          }}>
            Available for opportunities
          </div>

          <h1 style={{
            fontFamily: 'var(--ff-head)', fontSize: 'clamp(2.2rem, 5vw, 4rem)',
            fontWeight: 700, lineHeight: 1.1, color: 'var(--text)',
            marginBottom: '0.5rem', animation: 'fadeUp 0.7s ease both',
          }}>
            Roksana<br />
            <span style={{ color: 'var(--accent)' }}>Akter</span>
          </h1>

          <p style={{
            fontSize: '1.1rem', color: 'var(--muted)', marginBottom: '1.5rem',
            fontWeight: 300, animation: 'fadeUp 0.8s ease both',
          }}>
            Web Developer · ML Enthusiast · CSE Student
          </p>

          <p style={{
            fontSize: 14, color: 'var(--muted)', maxWidth: 420,
            marginBottom: '2rem', animation: 'fadeUp 0.9s ease both', lineHeight: 1.8,
          }}>
            I build web applications with modern technologies and explore machine learning
            to create intelligent, impactful solutions. Currently pursuing my BSc at
            Green University of Bangladesh.
          </p>

          <div className="hero-btn-group" style={{ animation: 'fadeUp 1s ease both' }}>
            <BtnPrimary onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
              View Projects
            </BtnPrimary>
            <BtnOutline onClick={() => window.location.href = 'mailto:roksanaoni9@gmail.com'}>
              Get in Touch
            </BtnOutline>
          </div>
        </div>

        {/* Photo */}
        <div className="hero-photo-wrap">
          <div className="hero-photo-inner">
            {imgError ? (
              <div style={{
                width: '100%', height: '100%', borderRadius: 12,
                background: 'var(--bg3)', display: 'flex', alignItems: 'center',
                justifyContent: 'center', border: '1px solid var(--border)',
                fontFamily: 'var(--ff-head)', fontSize: '3rem', color: 'var(--accent)',
                position: 'relative', zIndex: 1,
              }}>
                RA
              </div>
            ) : (
              <img
                src={profileImg}
                alt="Roksana Akter"
                onError={() => setImgError(true)}
                style={{
                  width: '100%', height: '100%', objectFit: 'cover',
                  borderRadius: 12, filter: 'grayscale(10%) contrast(1.05)',
                  position: 'relative', zIndex: 1,
                  border: '1px solid var(--border)',
                }}
              />
            )}
            <div style={{
              position: 'absolute', top: 16, left: 16, right: -16, bottom: -16,
              border: '1.5px solid var(--accent)', borderRadius: 12, opacity: 0.35,
            }} />
          </div>
        </div>
      </section>
    </>
  );
}

function BtnPrimary({ children, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: 'var(--accent)', color: '#0c0f1a',
        padding: '10px 24px', borderRadius: 6, border: 'none',
        fontFamily: 'var(--ff-body)', fontSize: 13, fontWeight: 500,
        cursor: 'pointer', letterSpacing: '0.04em',
        opacity: hov ? 0.85 : 1, transition: 'opacity 0.2s',
      }}>
      {children}
    </button>
  );
}

function BtnOutline({ children, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <button onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? 'rgba(232,201,126,0.08)' : 'transparent',
        color: 'var(--accent)',
        padding: '10px 24px', borderRadius: 6,
        border: '0.5px solid var(--accent)',
        fontFamily: 'var(--ff-body)', fontSize: 13, fontWeight: 500,
        cursor: 'pointer', letterSpacing: '0.04em', transition: 'background 0.2s',
      }}>
      {children}
    </button>
  );
}
