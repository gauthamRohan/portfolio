import React, { useState } from 'react';
import { FaArrowRight, FaChartBar, FaCog, FaDatabase, FaRobot } from 'react-icons/fa';

const projects = [
  {
    title: 'Infrastructure Intelligence Platform',
    category: 'Agentic AI Platform',
    icon: <FaRobot />,
    desc: 'Architected an AI-led incident autonomy platform on Azure Web Apps, using Azure Functions for agent orchestration via the Microsoft Agent Framework and Azure AI Search for retrieval over technical documentation. Orchestrated agents triage Windows, Linux, Storage, and Backup incidents end to end.',
    impact: 'Cut resolution time by 40% and lifted SLA compliance to 99%',
    tech: ['Azure Web Apps', 'Azure Functions', 'MAF', 'Azure AI Search']
  },
  {
    title: 'Capacity Forecasting System',
    category: 'ML Pipeline',
    icon: <FaChartBar />,
    desc: 'Time-series ML model over CPU and memory telemetry from 2,000+ enterprise servers, predicting future demand trends and enabling proactive infrastructure scaling.',
    impact: 'Prevented resource exhaustion across enterprise infrastructure',
    tech: ['Python', 'GCP', 'Time Series', 'Prophet']
  },
  {
    title: 'Client Roaming Success Prediction',
    category: 'ML Classification',
    icon: <FaDatabase />,
    desc: 'ML classification model analyzing wireless session patterns to proactively identify roaming failures, with predictions surfaced as business-facing KPIs.',
    impact: 'Improved enterprise network reliability across sites via a Looker Studio dashboard',
    tech: ['Python', 'Scikit-learn', 'Looker Studio']
  },
  {
    title: 'Enterprise Device Migration Automation',
    category: 'Python Automation',
    icon: <FaCog />,
    desc: 'Production Python automation for large-scale AOS device migration across enterprise infrastructure, integrating REST APIs for metadata extraction, validation, and execution with full error handling.',
    impact: 'Replaced ~15 engineers across 2 shifts, cutting the timeline from 12 months to 6 at a 95%+ success rate',
    tech: ['Python', 'REST APIs', 'Automation']
  },
  {
    title: 'Stock Sentiment Analysis Bot',
    category: 'NLP Automation',
    icon: <FaChartBar />,
    desc: 'Autonomous stock analysis web application using GPT to scrape and aggregate real-time financial news, performing entity-level sentiment analysis and converting it into structured buy/sell/hold signals.',
    impact: 'Delivered through this portfolio’s own chatbot for on-demand market insight',
    tech: ['GPT', 'NLP', 'Azure Functions']
  },
  {
    title: 'Personal Portfolio Platform',
    category: 'Full-Stack GenAI',
    icon: <FaRobot />,
    desc: 'This site — designed, built, and deployed on Azure App Service, with an integrated RAG chatbot personal assistant extended with stock and weather agents for real-time information retrieval.',
    impact: 'A live demonstration of the same agentic patterns used in production',
    tech: ['React', 'Azure App Service', 'Azure OpenAI', 'RAG']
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
            Enterprise systems and hands-on builds across agentic AI, forecasting, automation, and NLP.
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
