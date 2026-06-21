import React from 'react';
import { FaCloud, FaCode, FaCog, FaDatabase, FaRobot } from 'react-icons/fa';

const categories = [
  {
    name: 'Core Languages',
    color: '#ff7a45',
    icon: <FaCode />,
    skills: ['Python', 'C', 'REST APIs', 'Scripting']
  },
  {
    name: 'Modeling & Data',
    color: '#27e1c1',
    icon: <FaDatabase />,
    skills: ['EDA', 'Feature Engineering', 'Model Training', 'Evaluation', 'Deep Learning', 'SMOTE']
  },
  {
    name: 'MLOps & Cloud',
    color: '#ffd166',
    icon: <FaCloud />,
    skills: ['GCP', 'Kubeflow', 'Docker', 'Jupyter', 'Pandas', 'Scikit-learn']
  },
  {
    name: 'GenAI Systems',
    color: '#ff4d8d',
    icon: <FaRobot />,
    skills: ['RAG', 'Vector DB', 'Agents', 'Guardrails', 'LLM Orchestration']
  },
  {
    name: 'Automation',
    color: '#8eff80',
    icon: <FaCog />,
    skills: ['Python Scripts', 'Workflow Design', 'n8n', 'Web Scraping', 'Flask']
  }
];

export default function TechStack() {
  return (
    <section id="skills" className="tech-stack">
      <div className="container">
        <div className="section-heading" data-reveal>
          <span className="section-kicker">Skills</span>
          <h2>Modern tooling for production-grade ML work.</h2>
          <p className="section-desc">
            A stack shaped around deployment, experimentation, and shipping useful systems inside complex environments.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map((cat, i) => (
            <article
              key={cat.name}
              className="skill-category"
              style={{ '--skill-accent': cat.color, '--delay': `${i * 70}ms` }}
              data-reveal
            >
              <div className="skill-category-head">
                <div className="skill-category-icon">{cat.icon}</div>
                <div>
                  <h3>{cat.name}</h3>
                  <p>{cat.skills.length} tools and capabilities</p>
                </div>
              </div>
              <div className="skill-items">
                {cat.skills.map((skill) => (
                  <div key={skill} className="skill-item">
                    {skill}
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
