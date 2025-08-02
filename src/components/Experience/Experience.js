import React, { useState } from 'react';
import './Experience.css';

const Experience = () => {
  const [activeTab, setActiveTab] = useState('experience');

  const experiences = [
    {
      id: 1,
      title: 'Library Data Analytics Assistant',
      company: 'Northern Arizona University Library',
      location: 'Flagstaff, AZ',
      duration: 'Aug 2024 – May 2025',
      type: 'Part-time',
      category: 'Data Analytics',
      description: 'Provided comprehensive data analytics support and technical training for university library systems, directly supporting research efficiency and user data analysis capabilities.',
      responsibilities: [
        'Trained 100+ students and faculty on advanced data analysis tools (Excel, Tableau)',
        'Provided technical support for research databases and analytics platforms',
        'Improved research efficiency and user confidence by 30% through data literacy training',
        'Developed user training materials and documentation for analytics tools',
        'Supported data-driven decision making for library resource allocation',
        'Maintained detailed user interaction records and service metrics'
      ],
      achievements: [
        'Successfully trained over 100 users on data analysis platforms',
        'Achieved 30% improvement in user research efficiency',
        'Developed comprehensive training curriculum for analytics tools',
        'Enhanced service delivery through data-driven insights'
      ],
      regulatoryRelevance: [
        'Stakeholder Training: Demonstrated ability to educate users on complex systems',
        'Documentation: Maintained detailed records for service improvement',
        'Process Improvement: Applied data insights to enhance service delivery',
        'User Support: Provided technical assistance for data analysis tools'
      ],
      technologies: ['Excel', 'Tableau', 'Research Databases', 'Data Analysis Tools', 'Training Materials']
    },
    {
      id: 2,
      title: 'Risk Analytics Intern',
      company: 'Defense Metallurgical Research Laboratory (DRDO)',
      location: 'Hyderabad, India',
      duration: 'Jul 2022 – Sep 2022',
      type: 'Internship',
      category: 'Risk & Quality Analytics',
      description: 'Conducted comprehensive materials risk assessment and quality control analysis supporting defense industry regulatory compliance and certification processes.',
      responsibilities: [
        'Analyzed stress behavior and elasticity properties of Ti 6Al-4V defense alloys',
        'Conducted 15+ comprehensive materials testing experiments with statistical analysis',
        'Applied Python and Power BI for materials property analysis and reporting',
        'Documented testing protocols and results supporting regulatory certification',
        'Supported quality assurance processes for defense material specifications',
        'Maintained detailed experimental records for audit and compliance purposes'
      ],
      achievements: [
        'Successfully analyzed 15+ materials testing experiments',
        'Contributed to Ti 6Al-4V alloy certification process',
        'Enhanced testing protocols through statistical analysis',
        'Supported defense industry quality assurance standards'
      ],
      regulatoryRelevance: [
        'Regulatory Compliance: Supported defense material certification processes',
        'Quality Control: Applied statistical methods for specification adherence',
        'Documentation: Maintained comprehensive records for regulatory review',
        'Risk Assessment: Analyzed material properties for safety and compliance'
      ],
      technologies: ['Python', 'Power BI', 'Statistical Analysis', 'XRD Analysis', 'Materials Testing']
    }
  ];

  const education = [
    {
      id: 1,
      degree: 'Master of Science in Business Analytics',
      institution: 'Northern Arizona University',
      location: 'Flagstaff, AZ, USA',
      duration: 'Aug 2023 – May 2025',
      gpa: 'Strong Academic Performance',
      status: 'Completed',
      specialization: 'Regulatory Analytics & Risk Management',
      relevantCoursework: [
        'Statistical Analysis & Modeling',
        'Database Management & SQL',
        'Python for Data Analysis',
        'Business Intelligence & Visualization',
        'Risk Management & Analytics',
        'Financial Data Analysis'
      ],
      projects: [
        'Banking Risk Analytics Capstone (40,000+ records analysis)',
        'CRM Development with Palantir Foundry',
        'Customer Churn Prediction Models',
        'Financial Forecasting & Regulatory Reporting'
      ],
      achievements: [
        'Specialized focus on regulatory reporting and compliance analytics',
        'Extensive hands-on experience with SQL, Python, and BI tools',
        'Real-world financial data analysis projects',
        'Strong foundation in risk management theory and applications'
      ]
    },
    {
      id: 2,
      degree: 'Bachelor of Technology in Metallurgical Engineering',
      institution: 'JNTU Hyderabad',
      location: 'Hyderabad, India',
      duration: 'Aug 2019 – Jul 2023',
      gpa: 'Good Academic Standing',
      status: 'Completed',
      specialization: 'Materials Science & Quality Control',
      relevantCoursework: [
        'Statistical Quality Control',
        'Materials Testing & Analysis',
        'Data Analysis & Experimental Design',
        'Process Control & Optimization',
        'Engineering Mathematics & Statistics',
        'Research Methodology'
      ],
      projects: [
        'Materials Property Analysis using Statistical Methods',
        'Quality Control Process Optimization',
        'Experimental Design & Data Analysis',
        'Materials Testing Protocol Development'
      ],
      achievements: [
        'Strong foundation in statistical analysis and quality control',
        'Extensive experience with experimental design and data analysis',
        'Developed analytical and problem-solving skills',
        'Built foundation for advanced data analytics career'
      ]
    }
  ];

  const certifications = [
    {
      name: 'Tableau Certified Data Analyst',
      issuer: 'Salesforce',
      date: '2025',
      status: 'Active',
      credentialId: 'Available upon request',
      description: 'Comprehensive certification in data visualization and business intelligence'
    },
    {
      name: 'Google Project Management Professional Certificate',
      issuer: 'Google',
      date: '2024',
      status: 'Active',
      credentialId: 'Available upon request',
      description: 'Professional project management skills and methodologies'
    },
    {
      name: 'Harnessing the Power of Data with Power BI',
      issuer: 'Coursera/Microsoft',
      date: '2024',
      status: 'Active',
      credentialId: 'Available upon request',
      description: 'Advanced Power BI skills for business intelligence and reporting'
    },
    {
      name: 'Google Data Analysis with R Programming',
      issuer: 'Google',
      date: '2024',
      status: 'Active',
      credentialId: 'Available upon request',
      description: 'Statistical analysis and data manipulation using R'
    },
    {
      name: 'BCG Data Science & Financial Services Simulation',
      issuer: 'BCG/Forage',
      date: '2025',
      status: 'Active',
      credentialId: 'Available upon request',
      description: 'Real-world financial services data science experience'
    },
    {
      name: 'Accenture North America Data Analytics Certification',
      issuer: 'Accenture/Forage',
      date: '2024',
      status: 'Active',
      credentialId: 'Available upon request',
      description: 'Professional data analytics skills and methodologies'
    }
  ];

  const renderExperience = () => (
    <div className="experience-content">
      {experiences.map((exp) => (
        <div key={exp.id} className="experience-item">
          <div className="experience-header">
            <div className="experience-main">
              <h3 className="experience-title">{exp.title}</h3>
              <div className="experience-company">
                <strong>{exp.company}</strong> • {exp.location}
              </div>
              <div className="experience-meta">
                <span className="experience-duration">{exp.duration}</span>
                <span className="experience-type">{exp.type}</span>
                <span className="experience-category">{exp.category}</span>
              </div>
            </div>
          </div>
          
          <p className="experience-description">{exp.description}</p>
          
          <div className="experience-sections">
            <div className="experience-section">
              <h4>Key Responsibilities</h4>
              <ul className="experience-list">
                {exp.responsibilities.map((resp, index) => (
                  <li key={index}>{resp}</li>
                ))}
              </ul>
            </div>
            
            <div className="experience-section">
              <h4>Key Achievements</h4>
              <ul className="experience-list achievements">
                {exp.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
            
            <div className="experience-section regulatory">
              <h4>🏛️ Regulatory Data Analyst Relevance</h4>
              <ul className="experience-list regulatory-list">
                {exp.regulatoryRelevance.map((relevance, index) => (
                  <li key={index}>{relevance}</li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="experience-technologies">
            <h4>Technologies & Tools</h4>
            <div className="tech-tags">
              {exp.technologies.map((tech, index) => (
                <span key={index} className="tech-tag">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderEducation = () => (
    <div className="education-content">
      {education.map((edu) => (
        <div key={edu.id} className="education-item">
          <div className="education-header">
            <div className="education-main">
              <h3 className="education-degree">{edu.degree}</h3>
              <div className="education-institution">
                <strong>{edu.institution}</strong> • {edu.location}
              </div>
              <div className="education-meta">
                <span className="education-duration">{edu.duration}</span>
                <span className="education-status">{edu.status}</span>
                <span className="education-specialization">{edu.specialization}</span>
              </div>
            </div>
          </div>
          
          <div className="education-sections">
            <div className="education-section">
              <h4>Relevant Coursework</h4>
              <div className="coursework-grid">
                {edu.relevantCoursework.map((course, index) => (
                  <span key={index} className="course-tag">{course}</span>
                ))}
              </div>
            </div>
            
            <div className="education-section">
              <h4>Key Projects</h4>
              <ul className="education-list">
                {edu.projects.map((project, index) => (
                  <li key={index}>{project}</li>
                ))}
              </ul>
            </div>
            
            <div className="education-section">
              <h4>Academic Achievements</h4>
              <ul className="education-list achievements">
                {edu.achievements.map((achievement, index) => (
                  <li key={index}>{achievement}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );

  const renderCertifications = () => (
    <div className="certifications-content">
      <div className="certifications-grid">
        {certifications.map((cert, index) => (
          <div key={index} className="certification-card">
            <div className="cert-header">
              <h4 className="cert-name">{cert.name}</h4>
              <span className={`cert-status ${cert.status.toLowerCase()}`}>
                {cert.status === 'Active' ? '✓ Active' : cert.status}
              </span>
            </div>
            <div className="cert-details">
              <div className="cert-issuer">{cert.issuer}</div>
              <div className="cert-date">Issued: {cert.date}</div>
            </div>
            <p className="cert-description">{cert.description}</p>
            <div className="cert-credential">
              <small>Credential ID: {cert.credentialId}</small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <h2 className="section-title">Professional Background</h2>
        
        <div className="experience-intro">
          <p className="experience-description">
            <strong>Comprehensive background</strong> combining <strong>academic excellence</strong> in 
            business analytics with <strong>hands-on experience</strong> in data analysis, 
            stakeholder training, and regulatory compliance across multiple industries.
          </p>
        </div>

        <div className="experience-navigation">
          <button
            className={`nav-btn ${activeTab === 'experience' ? 'active' : ''}`}
            onClick={() => setActiveTab('experience')}
          >
            <span className="nav-icon">💼</span>
            <span className="nav-text">Work Experience</span>
          </button>
          <button
            className={`nav-btn ${activeTab === 'education' ? 'active' : ''}`}
            onClick={() => setActiveTab('education')}
          >
            <span className="nav-icon">🎓</span>
            <span className="nav-text">Education</span>
          </button>
          <button
            className={`nav-btn ${activeTab === 'certifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('certifications')}
          >
            <span className="nav-icon">📜</span>
            <span className="nav-text">Certifications</span>
          </button>
        </div>

        <div className="experience-tabs">
          {activeTab === 'experience' && renderExperience()}
          {activeTab === 'education' && renderEducation()}
          {activeTab === 'certifications' && renderCertifications()}
        </div>

        <div className="experience-summary">
          <div className="summary-content">
            <h3 className="summary-title">Ready for Regulatory Data Analyst Role</h3>
            <p className="summary-description">
              My combination of <strong>advanced analytics education</strong>, <strong>practical 
              data analysis experience</strong>, and <strong>regulatory compliance background</strong> 
              positions me perfectly for the regulatory data analyst position. I bring both the 
              technical skills and fresh perspective needed to excel in your team.
            </p>
            <div className="summary-highlights">
              <div className="highlight">
                <span className="highlight-icon">🎯</span>
                <span>Direct alignment with job requirements</span>
              </div>
              <div className="highlight">
                <span className="highlight-icon">⚡</span>
                <span>Ready for immediate contribution</span>
              </div>
              <div className="highlight">
                <span className="highlight-icon">🚀</span>
                <span>Strong growth potential and eagerness to learn</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;