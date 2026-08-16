import React from 'react';
import resumeData from '../data/resume.json';
import { FaBriefcase, FaEnvelope, FaFilePdf, FaGraduationCap, FaMapPin, FaTools } from 'react-icons/fa';

function IconFor(section) {
  if (section === 'experience') return <FaBriefcase />;
  if (section === 'education') return <FaGraduationCap />;
  return <FaTools />;
}

function cleanText(value) {
  return String(value || '')
    .replace(/â€¢/g, '')
    .replace(/•/g, '')
    .replace(/â€”/g, '-')
    .trim();
}

function splitLink(value) {
  const [text, url] = String(value || '').split(' | ');
  return { text: cleanText(text), url: url && url.startsWith('http') ? url.trim() : null };
}

export default function ResumeDetails() {
  const resume = resumeData || {};
  const sections = resume.sections || {};
  const summary = (sections.summary || []).join(' ');

  return (
    <section id="resume" className="resume">
      <div className="container">
        <div className="section-heading" data-reveal>
          <span className="section-kicker">Resume</span>
          <h2>Experience, education, and technical foundations in one place.</h2>
          <p className="section-desc">
            A concise snapshot of Rohan&apos;s profile, with emphasis on enterprise delivery and production-oriented ML work.
          </p>
        </div>

        <div className="resume-grid">
          <aside className="resume-side" data-reveal>
            <div className="profile">
              <img src="/profile.jpg" alt="Rohan" />
              <h3>{resume.name || 'Rohan Sakthivel P'}</h3>
              <p className="muted">AI/ML Engineer - Chennai, India</p>
              <p className="profile-summary">{summary}</p>
              <a className="btn btn-primary" href="/resume.pdf" target="_blank" rel="noreferrer">
                <FaFilePdf /> Download Resume
              </a>
            </div>

            <div className="contact-card">
              <h4>Quick Facts</h4>
              <div className="contact-line"><FaMapPin /> Chennai, India</div>
              <div className="contact-line"><FaEnvelope /> rohanpkg07@gmail.com</div>
            </div>
          </aside>

          <div className="resume-main">
            {sections.experience && (
              <div className="timeline-section section-card" data-reveal style={{ '--delay': '80ms' }}>
                <h3>{IconFor('experience')} Experience</h3>
                <ul className="timeline">
                  {sections.experience.map((item, i) => (
                    <li key={i} className="timeline-item">
                      <div className="timeline-dot" />
                      <div className="timeline-content">{cleanText(item)}</div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {sections.education && (
              <div className="timeline-section section-card" data-reveal style={{ '--delay': '140ms' }}>
                <h3>{IconFor('education')} Education</h3>
                <ul className="timeline">
                  {sections.education.map((item, i) => (
                    <li key={i} className="timeline-item">
                      <div className="timeline-dot" />
                      <div className="timeline-content">{cleanText(item)}</div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {sections.skills && (
              <div className="skills-section section-card" data-reveal style={{ '--delay': '200ms' }}>
                <h3><FaTools /> Skills Snapshot</h3>
                <div className="skills-list">
                  {sections.skills.map((skill, i) => (
                    <span key={i} className="skill">{cleanText(skill)}</span>
                  ))}
                </div>
              </div>
            )}

            {sections.projects && (
              <div className="projects-section section-card" data-reveal style={{ '--delay': '260ms' }}>
                <h3>Highlighted Resume Project</h3>
                <div className="card-list">
                  {sections.projects.map((project, i) => (
                    <div key={i} className="card small-card">{cleanText(project)}</div>
                  ))}
                </div>
              </div>
            )}

            {sections.certifications && (
              <div className="certs-section section-card" data-reveal style={{ '--delay': '320ms' }}>
                <h3>Certifications & Publication</h3>
                <ul className="cert-list">
                  {sections.certifications.map((certification, i) => {
                    const { text, url } = splitLink(certification);
                    return (
                      <li key={i}>
                        {url ? (
                          <a href={url} target="_blank" rel="noreferrer" className="cert-link">
                            {text}
                          </a>
                        ) : (
                          text
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
