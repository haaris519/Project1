import React from 'react';
import './About.css';

const About = () => {
  const keyHighlights = [
    {
      icon: '🎓',
      title: 'M.S. Business Analytics',
      description: 'Northern Arizona University graduate with specialized focus on regulatory reporting and risk management'
    },
    {
      icon: '🏦',
      title: 'Banking Analytics Expert',
      description: 'Analyzed 40,000+ customer records for regulatory compliance and risk assessment modeling'
    },
    {
      icon: '📊',
      title: 'Technical Proficiency',
      description: 'Advanced skills in SQL, Python, Excel, Tableau, and Power BI for regulatory data analysis'
    },
    {
      icon: '🎯',
      title: 'Risk Management',
      description: 'Developed KRIs, predictive models, and compliance frameworks with 85% accuracy rates'
    }
  ];

  const coreCompetencies = [
    'Regulatory Reporting & Compliance',
    'Risk Analytics & KRI Development', 
    'Financial Data Modeling',
    'SQL & Python Programming',
    'Advanced Excel & BI Tools',
    'Stakeholder Communication',
    'Data Governance & Quality',
    'Audit Support & Documentation'
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text">
            <div className="about-intro">
              <h3 className="about-subtitle gradient-text">
                Regulatory Data Analyst & Risk Management Specialist
              </h3>
              <p className="about-description">
                I'm a recent <strong>M.S. Business Analytics graduate</strong> with a passion for 
                transforming complex financial data into actionable regulatory insights. My expertise 
                spans across <strong>SQL, Python, and advanced Excel</strong> with proven experience 
                in <strong>banking analytics, regulatory compliance, and risk management systems</strong>.
              </p>
              
              <p className="about-description">
                Through hands-on projects analyzing <strong>40,000+ financial records</strong> and 
                developing enterprise CRM systems, I've built a strong foundation in 
                <strong> data governance, KRI development, and stakeholder reporting</strong>. 
                My fresh academic perspective combined with practical experience positions me to 
                deliver innovative solutions while maintaining the accuracy and compliance standards 
                required in regulatory environments.
              </p>
            </div>

            <div className="value-proposition">
              <h4 className="value-title">What I Bring to Your Team:</h4>
              <ul className="value-list">
                <li>
                  <strong>Immediate Impact:</strong> Ready-to-deploy skills in SQL, Python, and Excel 
                  specifically applied to regulatory data analysis
                </li>
                <li>
                  <strong>Regulatory Focus:</strong> Direct experience with banking compliance, 
                  risk assessment models, and audit support documentation
                </li>
                <li>
                  <strong>Modern Approach:</strong> Fresh training in cutting-edge analytics tools 
                  and methodologies combined with industry best practices
                </li>
                <li>
                  <strong>Stakeholder Communication:</strong> Proven ability to present complex 
                  analytical insights to business users and executive stakeholders
                </li>
              </ul>
            </div>

            <div className="core-competencies">
              <h4 className="competencies-title">Core Competencies</h4>
              <div className="competencies-grid">
                {coreCompetencies.map((competency, index) => (
                  <div key={index} className="competency-item">
                    <span className="competency-check">✓</span>
                    <span className="competency-text">{competency}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="about-highlights">
            {keyHighlights.map((highlight, index) => (
              <div key={index} className="highlight-card">
                <div className="highlight-icon">{highlight.icon}</div>
                <div className="highlight-content">
                  <h4 className="highlight-title">{highlight.title}</h4>
                  <p className="highlight-description">{highlight.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-stats">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number gradient-accent-text">100%</div>
              <div className="stat-label">Committed to Excellence</div>
            </div>
            <div className="stat-item">
              <div className="stat-number gradient-accent-text">6+</div>
              <div className="stat-label">Professional Certifications</div>
            </div>
            <div className="stat-item">
              <div className="stat-number gradient-accent-text">2+</div>
              <div className="stat-label">Years Combined Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number gradient-accent-text">24/7</div>
              <div className="stat-label">Available to Start</div>
            </div>
          </div>
        </div>

        <div className="about-cta">
          <h3 className="cta-title">Ready to Drive Regulatory Excellence</h3>
          <p className="cta-description">
            I'm excited to bring my analytical expertise and fresh perspective to your 
            regulatory data and systems team. Let's discuss how I can contribute to your 
            risk management and compliance objectives.
          </p>
          <div className="cta-buttons">
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn btn-primary"
            >
              Let's Connect
            </button>
            <button 
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn btn-outline"
            >
              View My Projects
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;