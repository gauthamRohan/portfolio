import React from 'react';
import { FaArrowRight } from 'react-icons/fa';

const profile = '/profile.jpg';

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy" data-reveal>
          <div className="hero-badge">AI/ML Engineer &middot; GenAI &amp; Agentic Systems</div>
          <h1>Turning infrastructure data into <em>reliable</em> AI products.</h1>
          <p className="hero-lead">
            Rohan builds forecasting systems, agentic incident-response platforms, and production GenAI workflows
            for enterprise-scale environments &mdash; with a focus on clarity, reliability, and measurable business value.
          </p>
          <div className="hero-stats">
            <div className="stat-card">
              <strong>2+ yrs</strong>
              <span>Enterprise AI/ML delivery</span>
            </div>
            <div className="stat-card">
              <strong>40%</strong>
              <span>Faster incident resolution</span>
            </div>
            <div className="stat-card">
              <strong>99%</strong>
              <span>SLA compliance lifted</span>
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
            <strong>AI/ML Engineer, TCS &middot; IKEA</strong>
          </div>
        </div>
      </div>
    </section>
  );
}
