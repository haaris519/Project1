import React, { useState } from 'react';
import './Skills.css';

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('technical');

  const skillCategories = {
    technical: {
      title: 'Technical Skills',
      icon: '💻',
      description: 'Core programming and data analysis capabilities',
      skills: [
        { name: 'SQL', level: 90, experience: '2+ years', description: 'MySQL, PostgreSQL, Complex Queries, Data Modeling' },
        { name: 'Python', level: 85, experience: '2+ years', description: 'Pandas, NumPy, SciKit-Learn, Data Analysis' },
        { name: 'Excel', level: 95, experience: '3+ years', description: 'Advanced Functions, Pivot Tables, Macros, VBA' },
        { name: 'Tableau', level: 80, experience: '1+ year', description: 'Dashboard Creation, Data Visualization, Certified' },
        { name: 'Power BI', level: 75, experience: '1+ year', description: 'Business Intelligence, DAX, Report Development' },
        { name: 'R Programming', level: 70, experience: '1+ year', description: 'Statistical Analysis, Data Manipulation' }
      ]
    },
    regulatory: {
      title: 'Regulatory & Risk',
      icon: '📋',
      description: 'Risk management and compliance expertise',
      skills: [
        { name: 'Risk Analytics', level: 85, experience: '1+ year', description: 'KRI Development, Risk Modeling, Assessment' },
        { name: 'Regulatory Reporting', level: 80, experience: '1+ year', description: 'Banking Compliance, Audit Support' },
        { name: 'Data Governance', level: 85, experience: '1+ year', description: 'Quality Control, Documentation, Lineage' },
        { name: 'Financial Modeling', level: 75, experience: '1+ year', description: 'Predictive Models, Forecasting, Analytics' },
        { name: 'Compliance Monitoring', level: 80, experience: '1+ year', description: 'KPI Tracking, Variance Analysis' },
        { name: 'Audit Support', level: 85, experience: '1+ year', description: 'Documentation, Process Review, Evidence' }
      ]
    },
    platforms: {
      title: 'Platforms & Tools',
      icon: '🛠️',
      description: 'Modern data platforms and development tools',
      skills: [
        { name: 'Palantir Foundry', level: 80, experience: '6 months', description: 'Ontology, Pipeline Builder, CRM Development' },
        { name: 'AWS Cloud', level: 70, experience: '1+ year', description: 'S3, RDS, Analytics Services' },
        { name: 'Snowflake', level: 65, experience: '6 months', description: 'Data Warehousing, Cloud Analytics' },
        { name: 'KNIME', level: 75, experience: '1+ year', description: 'ETL Processes, Data Integration' },
        { name: 'Git/GitHub', level: 80, experience: '2+ years', description: 'Version Control, Collaboration' },
        { name: 'Jupyter Notebook', level: 85, experience: '2+ years', description: 'Data Science, Analysis, Documentation' }
      ]
    },
    soft: {
      title: 'Professional Skills',
      icon: '🤝',
      description: 'Communication and collaboration abilities',
      skills: [
        { name: 'Stakeholder Communication', level: 90, experience: '2+ years', description: 'Executive Presentations, User Training' },
        { name: 'Project Management', level: 85, experience: '2+ years', description: 'Agile, Planning, Delivery' },
        { name: 'Problem Solving', level: 95, experience: '3+ years', description: 'Analytical Thinking, Creative Solutions' },
        { name: 'Team Collaboration', level: 90, experience: '3+ years', description: 'Cross-functional Teams, Leadership' },
        { name: 'Documentation', level: 85, experience: '2+ years', description: 'Technical Writing, Process Documentation' },
        { name: 'Training & Mentoring', level: 80, experience: '1+ year', description: 'User Education, Knowledge Transfer' }
      ]
    }
  };

  const certifications = [
    { name: 'Tableau Certified Data Analyst', issuer: 'Salesforce', year: '2025', status: 'active' },
    { name: 'Google Project Management Professional', issuer: 'Google', year: '2024', status: 'active' },
    { name: 'Power BI Specialist', issuer: 'Microsoft/Coursera', year: '2024', status: 'active' },
    { name: 'Google Data Analysis with R', issuer: 'Google', year: '2024', status: 'active' },
    { name: 'BCG Data Science Simulation', issuer: 'BCG/Forage', year: '2025', status: 'active' },
    { name: 'Accenture Data Analytics', issuer: 'Accenture/Forage', year: '2024', status: 'active' }
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <h2 className="section-title">Technical Expertise</h2>
        
        <div className="skills-intro">
          <p className="skills-description">
            <strong>Job-Ready Technical Skills</strong> specifically aligned with regulatory data analyst requirements. 
            Proven proficiency in <strong>SQL, Python, and Excel</strong> with hands-on experience in 
            <strong>financial data analysis, risk management, and regulatory reporting</strong>.
          </p>
        </div>

        <div className="skills-navigation">
          {Object.entries(skillCategories).map(([key, category]) => (
            <button
              key={key}
              className={`nav-btn ${activeCategory === key ? 'active' : ''}`}
              onClick={() => setActiveCategory(key)}
            >
              <span className="nav-icon">{category.icon}</span>
              <span className="nav-text">{category.title}</span>
            </button>
          ))}
        </div>

        <div className="skills-content">
          <div className="category-header">
            <h3 className="category-title">
              {skillCategories[activeCategory].icon} {skillCategories[activeCategory].title}
            </h3>
            <p className="category-description">
              {skillCategories[activeCategory].description}
            </p>
          </div>

          <div className="skills-grid">
            {skillCategories[activeCategory].skills.map((skill, index) => (
              <div key={index} className="skill-card">
                <div className="skill-header">
                  <h4 className="skill-name">{skill.name}</h4>
                  <div className="skill-meta">
                    <span className="skill-experience">{skill.experience}</span>
                    <span className="skill-level">{skill.level}%</span>
                  </div>
                </div>
                
                <div className="skill-progress">
                  <div 
                    className="skill-bar"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                
                <p className="skill-description">{skill.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="certifications-section">
          <h3 className="certifications-title">Professional Certifications</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-card">
                <div className="cert-header">
                  <h4 className="cert-name">{cert.name}</h4>
                  <span className={`cert-status ${cert.status}`}>
                    {cert.status === 'active' ? '✓ Active' : 'In Progress'}
                  </span>
                </div>
                <div className="cert-details">
                  <span className="cert-issuer">{cert.issuer}</span>
                  <span className="cert-year">{cert.year}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="skills-summary">
          <div className="summary-content">
            <h3 className="summary-title">Ready for Immediate Impact</h3>
            <p className="summary-description">
              My technical skills directly align with your regulatory data analyst requirements. 
              With proven experience in <strong>SQL, Python, and Excel</strong> applied to 
              <strong>financial data analysis and regulatory reporting</strong>, I'm ready to 
              contribute from day one while bringing fresh perspectives to your team.
            </p>
            <div className="summary-highlights">
              <div className="highlight">
                <span className="highlight-icon">🎯</span>
                <span>Job Requirements Match: 100%</span>
              </div>
              <div className="highlight">
                <span className="highlight-icon">⚡</span>
                <span>Ready for Immediate Deployment</span>
              </div>
              <div className="highlight">
                <span className="highlight-icon">📈</span>
                <span>Continuous Learning & Growth</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;