import React from 'react';
import { FaCloud, FaCode, FaCog, FaDatabase, FaRobot, FaChartBar } from 'react-icons/fa';

const categories = [
  {
    name: 'Programming',
    icon: <FaCode />,
    skills: ['Python', 'SQL', 'C']
  },
  {
    name: 'Machine Learning',
    icon: <FaDatabase />,
    skills: ['Scikit-learn', 'XGBoost', 'Prophet', 'Pandas', 'NumPy', 'Feature Engineering', 'Time-Series Forecasting', 'Classification']
  },
  {
    name: 'Generative AI & LLMs',
    icon: <FaRobot />,
    skills: ['Azure OpenAI', 'OpenAI API', 'RAG', 'Vector Databases', 'Azure AI Search', 'Microsoft Agent Framework', 'LangChain', 'Prompt Engineering', 'Guardrails']
  },
  {
    name: 'Cloud & MLOps',
    icon: <FaCloud />,
    skills: ['Azure Web Apps', 'Azure Functions', 'Google Cloud Platform', 'Docker', 'Kubeflow Pipelines']
  },
  {
    name: 'Web & Automation',
    icon: <FaCog />,
    skills: ['React', 'Node.js', 'REST APIs', 'Python Automation', 'Web Scraping']
  },
  {
    name: 'Visualization',
    icon: <FaChartBar />,
    skills: ['Looker Studio', 'Matplotlib', 'Seaborn']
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
            A stack shaped around deployment, experimentation, and shipping useful systems inside complex
            enterprise environments.
          </p>
        </div>

        <div className="skills-grid">
          {categories.map((cat, i) => (
            <article
              key={cat.name}
              className="skill-category"
              style={{ '--delay': `${i * 60}ms` }}
              data-reveal
            >
              <div className="skill-category-head">
                <div className="skill-category-icon">{cat.icon}</div>
                <h3>{cat.name}</h3>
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
