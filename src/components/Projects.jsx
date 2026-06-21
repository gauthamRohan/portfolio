import React, { useState } from 'react';
import { FaArrowRight, FaChartBar, FaCog, FaDatabase, FaRobot } from 'react-icons/fa';

const projects = [
  {
    title: 'Capacity Forecasting System',
    category: 'ML Pipeline',
    icon: <FaChartBar />,
    desc: 'Developed a forecasting model on CPU and memory utilization across 2000+ servers using time-series patterns and predictive modeling.',
    impact: 'Enabled proactive infrastructure scaling before resource exhaustion',
    tech: ['Python', 'GCP', 'Time Series', 'ML Pipelines']
  },
  {
    title: 'Client Roaming Prediction Model',
    category: 'ML Model',
    icon: <FaDatabase />,
    desc: 'Built a predictive workflow around wireless session behavior to catch roaming failures before they reached end users.',
    impact: 'Improved network reliability across enterprise environments',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Pattern Analysis']
  },
  {
    title: 'Agentic Backup Monitoring Dashboard',
    category: 'GenAI System',
    icon: <FaRobot />,
    desc: 'Designed an autonomous backup monitoring experience that checks job health, triggers alerts, and drafts incident summaries.',
    impact: 'Delivered faster monitoring and clearer incident response context',
    tech: ['LLMs', 'Agents', 'GenAI', 'Kubeflow']
  },
  {
    title: 'Osteosarcoma Detection using CNN',
    category: 'Deep Learning',
    icon: <FaCog />,
    desc: 'Created an end-to-end classification pipeline for bone cancer cell detection with strong accuracy and balanced training data.',
    impact: 'Shipped as a Flask interface for practical medical usage',
    tech: ['Deep Learning', 'CNN', 'SMOTE', 'Flask']
  },
  {
    title: 'Stock Sentiment Analysis Bot',
    category: 'NLP Automation',
    icon: <FaChartBar />,
    desc: 'Automated financial-news scraping, sentiment scoring, and structured buy-sell-hold updates into a Discord bot workflow.',
    impact: 'Created real-time, digestible market intelligence',
    tech: ['NLP', 'n8n', 'Web Scraping', 'APIs']
  },
  {
    title: 'Enterprise Device Migration Automation',
    category: 'Python Automation',
    icon: <FaCog />,
    desc: 'Built Python automation for large-scale device migration with metadata validation, REST integrations, and resilient error handling.',
    impact: 'Reduced delivery time from 1 year to 6 months with 95%+ success',
    tech: ['Python', 'REST APIs', 'Automation', 'Error Handling']
  }
];

export default function Projects() {
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const spotlight = projects[spotlightIndex];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-heading" data-reveal>
          <span className="section-kicker">Projects</span>
          <h2>Work that balances ML depth with operational impact.</h2>
          <p className="section-desc">
            Enterprise systems and hands-on builds across forecasting, automation, deep learning, and GenAI.
          </p>
        </div>

        <div className="project-spotlight" data-reveal>
          <div className="spotlight-panel">
            <div className="spotlight-label">Project Spotlight</div>
            <div className="spotlight-head">
              <div className="spotlight-icon">{spotlight.icon}</div>
              <div>
                <div className="project-category">{spotlight.category}</div>
                <h3>{spotlight.title}</h3>
              </div>
            </div>
            <p className="project-desc">{spotlight.desc}</p>
            <div className="project-impact">{spotlight.impact}</div>
            <div className="project-tech">
              {spotlight.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

          <div className="spotlight-list">
            {projects.map((project, index) => (
              <button
                key={project.title}
                type="button"
                className={`spotlight-item ${spotlightIndex === index ? 'is-active' : ''}`}
                onMouseEnter={() => setSpotlightIndex(index)}
                onFocus={() => setSpotlightIndex(index)}
                onClick={() => setSpotlightIndex(index)}
              >
                <span className="spotlight-item-index">0{index + 1}</span>
                <span className="spotlight-item-copy">
                  <strong>{project.title}</strong>
                  <small>{project.category}</small>
                </span>
                <FaArrowRight />
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="project-card"
              data-reveal
              style={{ '--delay': `${index * 60}ms` }}
            >
              <div className="project-meta">
                <span className="project-index">0{index + 1}</span>
                <span className="project-category">{project.category}</span>
              </div>
              <div className="project-icon">{project.icon}</div>
              <h3>{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <div className="project-tech">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
