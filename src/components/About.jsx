import React from 'react';
import { FaCalendarAlt, FaGraduationCap, FaMapPin } from 'react-icons/fa';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <div className="section-heading" data-reveal>
          <span className="section-kicker">About</span>
          <h2>Built for practical AI, not just experiments.</h2>
          <p className="section-desc">
            Rohan&apos;s work sits at the intersection of business impact, infrastructure reliability, and modern
            generative AI.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text about-panel" data-reveal>
            <p>
              He designs AI systems for real operational environments, where accuracy, reliability, and clarity
              matter as much as the model itself &mdash; from agentic incident-response platforms on Azure to
              capacity forecasting over thousands of enterprise servers.
            </p>
            <p>
              With a Medical Electronics background and hands-on enterprise delivery experience, he brings a
              systems mindset to AI engineering: understand the signal, ship what helps, and make the solution
              easy to trust.
            </p>

            <div className="focus-cloud">
              <span>Agentic AI</span>
              <span>Azure OpenAI</span>
              <span>RAG Systems</span>
              <span>Capacity Forecasting</span>
              <span>Microsoft Agent Framework</span>
              <span>Enterprise Automation</span>
            </div>
          </div>

          <div className="about-details">
            <div className="detail-card" data-reveal style={{ '--delay': '80ms' }}>
              <FaGraduationCap />
              <h4>Education</h4>
              <p>M.Tech, AI &amp; ML</p>
              <small>BITS Pilani &middot; 2026&ndash;2028, in progress</small>
            </div>
            <div className="detail-card" data-reveal style={{ '--delay': '140ms' }}>
              <FaMapPin />
              <h4>Location</h4>
              <p>Chennai, India</p>
              <small>Open to exciting AI and GenAI opportunities</small>
            </div>
            <div className="detail-card" data-reveal style={{ '--delay': '200ms' }}>
              <FaCalendarAlt />
              <h4>Current Role</h4>
              <p>AI/ML Engineer</p>
              <small>Tata Consultancy Services &middot; IKEA account</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
