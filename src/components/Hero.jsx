import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const profile = '/profile.jpg';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy" data-reveal>
          <div className="hero-badge">Data Scientist / ML Systems / GenAI</div>
          <h1>Turning infrastructure data into reliable, human-friendly AI products.</h1>
          <p className="hero-lead">
            Rohan builds forecasting systems, anomaly detection pipelines, and agentic workflows for enterprise-scale environments with a strong focus on clarity, reliability, and measurable business value.
          </p>
          <div className="hero-stats">
            <div className="stat-card">
              <strong>1+ years</strong>
              <span>Enterprise ML delivery</span>
            </div>
            <div className="stat-card">
              <strong>2000+ servers</strong>
              <span>Forecasting data scale</span>
            </div>
            <div className="stat-card">
              <strong>95%+</strong>
              <span>Migration success rate</span>
            </div>
          </div>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#projects">Explore Projects <FaArrowRight /></a>
            <a className="btn btn-secondary" href="#contact">Let&apos;s Connect</a>
          </div>
        </div>

        <div className="hero-visual" data-reveal style={{ '--delay': '120ms' }}>
          <div className="portrait-card">
            <img src={profile} alt="Rohan" className="hero-portrait" />
          </div>
          <div className="mini-panel mini-panel-center">
            <span className="mini-label">Current Role</span>
            <strong>TCS Data Scientist</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
