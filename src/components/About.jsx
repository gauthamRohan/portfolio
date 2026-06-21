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
            Rohan&apos;s work sits at the intersection of business impact, infrastructure reliability, and modern machine learning.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-text about-panel" data-reveal>
            <p>
              He designs AI systems for real operational environments, where accuracy, reliability, and clarity matter as much as the model itself. That includes forecasting infrastructure demand, detecting failure patterns early, and automating repetitive enterprise workflows.
            </p>
            <p>
              With a Medical Electronics background and hands-on industry experience, he brings a systems mindset to data science: understand the signal, ship what helps, and make the solution easy to trust.
            </p>

            <div className="focus-cloud">
              <span>Capacity Forecasting</span>
              <span>Anomaly Detection</span>
              <span>Agentic AI</span>
              <span>RAG Systems</span>
              <span>MLOps</span>
              <span>Enterprise Automation</span>
            </div>
          </div>

          <div className="about-details">
            <div className="detail-card" data-reveal style={{ '--delay': '80ms' }}>
              <FaGraduationCap />
              <h4>Education</h4>
              <p>B.E. Medical Electronics</p>
              <small>Saveetha Engineering College - CGPA 8.4</small>
            </div>
            <div className="detail-card" data-reveal style={{ '--delay': '140ms' }}>
              <FaMapPin />
              <h4>Location</h4>
              <p>Chennai, India</p>
              <small>Open to exciting AI and data opportunities</small>
            </div>
            <div className="detail-card" data-reveal style={{ '--delay': '200ms' }}>
              <FaCalendarAlt />
              <h4>Current Role</h4>
              <p>Data Scientist</p>
              <small>Tata Consultancy Services</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
