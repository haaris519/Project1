import React, { useState } from 'react';
import './Projects.css';

const Projects = () => {
  const [activeProject, setActiveProject] = useState(0);

  const projects = [
    {
      id: 1,
      title: 'CRM Application Development with Regulatory Data Governance',
      subtitle: 'Palantir Foundry Enterprise Data Management System',
      category: 'Data Governance & CRM',
      duration: 'Jul 2025',
      client: 'Enterprise Development Project',
      technologies: ['Palantir Foundry', 'SQL', 'Ontology Design', 'Pipeline Builder', 'UI Development'],
      overview: 'Designed and implemented a comprehensive CRM system using Palantir Foundry with focus on regulatory data governance, audit trails, and compliance requirements. Built scalable ontology models and user-friendly interfaces for business stakeholders.',
      challenges: [
        'Design scalable data architecture for regulatory compliance requirements',
        'Implement comprehensive audit trails and data lineage tracking',
        'Create intuitive interface for 10+ business users with varying technical skills',
        'Ensure data quality and integrity for regulatory reporting standards',
        'Build 1:M relationship modeling between Company and Person objects'
      ],
      solutions: [
        'Developed relational data model with 1:M relationships using Palantir Ontology framework',
        'Implemented automated data validation rules and quality assurance checks',
        'Built low-code UI using Pipeline Builder enabling self-service analytics capabilities',
        'Created comprehensive audit logging system for regulatory compliance',
        'Designed user-friendly CRM interface supporting business workflow requirements'
      ],
      results: [
        'Improved data access speed by 40% for business users across the organization',
        'Enhanced data integrity supporting regulatory audit and compliance requirements',
        'Enabled real-time stakeholder reporting and analytics capabilities',
        'Reduced manual data processing efforts by 60% through automation',
        'Successfully deployed system supporting 10+ concurrent business users'
      ],
      regulatoryImpact: [
        'Audit Trail Compliance: Complete data lineage and change tracking capabilities',
        'Data Quality Assurance: Automated validation rules and exception reporting',
        'Access Controls: Role-based permissions and comprehensive data security',
        'Regulatory Documentation: Complete system documentation for compliance audits',
        'Data Governance: Standardized processes for data stewardship and management'
      ],
      technicalHighlights: [
        'Advanced Ontology design with complex relationship modeling',
        'Pipeline Builder implementation for automated data processing',
        'Custom UI development using Palantir Foundry low-code platform',
        'Integration with existing enterprise data sources and systems',
        'Scalable architecture supporting future business growth requirements'
      ],
      businessValue: [
        'Enhanced client relationship tracking and management capabilities',
        'Improved sales strategy alignment through better data visibility',
        'Reduced operational costs through process automation and efficiency',
        'Strengthened regulatory compliance posture for audit readiness',
        'Enabled data-driven decision making for business stakeholders'
      ],
      images: ['crm-dashboard.jpg', 'ontology-design.jpg', 'pipeline-builder.jpg'],
      liveDemo: null,
      sourceCode: 'Enterprise confidential',
      documentation: 'Available upon request for authorized personnel'
    },
    {
      id: 2,
      title: 'Banking Regulatory Compliance & Risk Analytics',
      subtitle: 'Foothill Bank Customer Risk Assessment Model',
      category: 'Regulatory Analytics',
      duration: 'Apr 2025',
      client: 'Academic Capstone Project',
      technologies: ['Python', 'Tableau', 'SQL', 'Jupyter Notebook', 'RapidMiner'],
      overview: 'Comprehensive analysis of 40,000+ bank customer records to identify behavioral patterns and develop predictive models supporting regulatory capital adequacy requirements and risk-adjusted pricing strategies.',
      challenges: [
        'Process large-scale financial dataset with complex customer demographics',
        'Develop regulatory-compliant risk assessment models',
        'Create executive-level stakeholder presentations',
        'Ensure statistical significance for regulatory reporting'
      ],
      solutions: [
        'Applied advanced SQL queries and Python data manipulation techniques',
        'Built machine learning models achieving 2.3x accuracy in risk prediction',
        'Created comprehensive Tableau dashboards for regulatory reporting',
        'Delivered executive presentations with actionable regulatory insights'
      ],
      results: [
        'Identified married customers as 2.3x more likely to commit to long-term deposits',
        'Developed predictive models supporting Basel III capital adequacy calculations',
        'Created automated variance reports highlighting significant risk trends',
        'Provided strategic recommendations for risk-adjusted pricing models'
      ],
      regulatoryImpact: [
        'Capital Adequacy Support: Models align with Basel III requirements',
        'Risk Assessment Framework: Developed KRIs for ongoing monitoring',
        'Compliance Reporting: Automated variance analysis and trend identification',
        'Stakeholder Communication: Executive-ready regulatory insights'
      ],
      images: ['dashboard1.jpg', 'analysis1.jpg', 'presentation1.jpg'],
      liveDemo: null,
      sourceCode: null,
      documentation: 'Available upon request'
    },
    {
      id: 2,
      title: 'Enterprise CRM with Regulatory Data Governance',
      subtitle: 'Palantir Foundry Data Management System',
      category: 'Data Governance',
      duration: 'Jul 2025',
      client: 'Enterprise Development Project',
      technologies: ['Palantir Foundry', 'SQL', 'Ontology Design', 'Pipeline Builder'],
      overview: 'Designed and implemented enterprise-grade CRM system with comprehensive data governance controls supporting regulatory audit requirements and stakeholder reporting objectives.',
      challenges: [
        'Design scalable data architecture for regulatory compliance',
        'Implement comprehensive audit trails and data lineage',
        'Create user-friendly interface for business stakeholders',
        'Ensure data quality and integrity for regulatory reporting'
      ],
      solutions: [
        'Developed relational data model with 1:M relationships using Ontology',
        'Implemented automated data validation and quality checks',
        'Built low-code UI enabling self-service analytics for 10+ users',
        'Created comprehensive audit logging and change tracking'
      ],
      results: [
        'Improved data access speed by 40% for business users',
        'Enhanced data integrity supporting regulatory audit requirements',
        'Enabled real-time stakeholder reporting and analytics',
        'Reduced manual data processing by 60%'
      ],
      regulatoryImpact: [
        'Audit Trail: Complete data lineage and change tracking',
        'Data Quality: Automated validation rules and exception reporting',
        'Access Controls: Role-based permissions and data security',
        'Compliance Documentation: Comprehensive system documentation'
      ],
      images: ['crm1.jpg', 'ontology1.jpg', 'dashboard2.jpg'],
      liveDemo: null,
      sourceCode: null,
      documentation: 'Enterprise confidential'
    },
    {
      id: 3,
      title: 'Customer Risk & Churn Prediction Model',
      subtitle: 'BCG Financial Services Risk Assessment',
      category: 'Risk Management',
      duration: 'Feb 2025',
      client: 'BCG Forage Simulation',
      technologies: ['Python', 'Random Forest', 'Pandas', 'SciKit-Learn', 'Jupyter'],
      overview: 'Developed comprehensive customer risk assessment framework using advanced machine learning techniques to identify high-risk segments and prevent churn in financial services context.',
      challenges: [
        'Build accurate predictive models for customer risk classification',
        'Handle imbalanced datasets typical in financial risk scenarios',
        'Create interpretable models for regulatory compliance',
        'Deliver actionable insights for risk mitigation strategies'
      ],
      solutions: [
        'Applied Random Forest algorithms with feature engineering',
        'Implemented cross-validation and model performance monitoring',
        'Created comprehensive risk scoring framework',
        'Developed early warning systems for proactive risk management'
      ],
      results: [
        'Achieved 85% accuracy in customer risk classification',
        'Identified key risk indicators for ongoing monitoring',
        'Reduced potential risk exposure through early identification',
        'Created scalable framework for continuous risk assessment'
      ],
      regulatoryImpact: [
        'Model Validation: Comprehensive documentation for regulatory review',
        'Risk Indicators: KRI development and monitoring framework',
        'Performance Tracking: Ongoing model accuracy and effectiveness',
        'Business Strategy: Risk-based customer segmentation and pricing'
      ],
      images: ['model1.jpg', 'risk1.jpg', 'bcg1.jpg'],
      liveDemo: null,
      sourceCode: 'Available upon request',
      documentation: 'Detailed methodology documentation available'
    },
    {
      id: 4,
      title: 'Materials Quality Control & Compliance Analytics',
      subtitle: 'DRDO Defense Materials Certification Support',
      category: 'Quality Assurance',
      duration: 'Jul-Sep 2022',
      client: 'Defense Metallurgical Research Laboratory',
      technologies: ['Python', 'Power BI', 'Statistical Analysis', 'XRD Analysis'],
      overview: 'Conducted comprehensive materials testing and statistical analysis supporting defense materials certification processes with rigorous quality control and regulatory compliance requirements.',
      challenges: [
        'Ensure statistical significance in materials property analysis',
        'Maintain detailed documentation for regulatory certification',
        'Apply advanced statistical methods to materials testing data',
        'Support defense industry compliance and quality standards'
      ],
      solutions: [
        'Conducted 15+ comprehensive stress and elasticity tests',
        'Applied statistical control methods and quality assurance protocols',
        'Created detailed documentation supporting certification processes',
        'Implemented data-driven process improvements'
      ],
      results: [
        'Successfully supported Ti 6Al-4V alloy certification process',
        'Established statistical control limits and quality specifications',
        'Enhanced testing protocols based on analytical insights',
        'Contributed to defense material quality assurance standards'
      ],
      regulatoryImpact: [
        'Certification Support: Analysis supporting material specifications',
        'Quality Control: Statistical methods ensuring compliance',
        'Documentation: Comprehensive records for regulatory review',
        'Process Improvement: Data-driven optimization of testing protocols'
      ],
      images: ['materials1.jpg', 'testing1.jpg', 'analysis2.jpg'],
      liveDemo: null,
      sourceCode: null,
      documentation: 'Confidential - Defense classification'
    }
  ];

  const ProjectCard = ({ project, index, isActive, onClick }) => (
    <div 
      className={`project-card ${isActive ? 'active' : ''}`}
      onClick={() => onClick(index)}
    >
      <div className="project-card-header">
        <div className="project-category">{project.category}</div>
        <div className="project-duration">{project.duration}</div>
      </div>
      <h3 className="project-card-title">{project.title}</h3>
      <p className="project-card-subtitle">{project.subtitle}</p>
      <div className="project-tech-preview">
        {project.technologies.slice(0, 3).map((tech, i) => (
          <span key={i} className="tech-tag-small">{tech}</span>
        ))}
        {project.technologies.length > 3 && (
          <span className="tech-more">+{project.technologies.length - 3}</span>
        )}
      </div>
    </div>
  );

  const activeProjectData = projects[activeProject];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <h2 className="section-title">Regulatory Analytics Projects</h2>
        
        <div className="projects-intro">
          <p className="projects-description">
            <strong>Real-world projects</strong> demonstrating expertise in <strong>regulatory reporting, 
            risk management, and financial data systems</strong>. Each project showcases technical 
            proficiency in <strong>SQL, Python, and Excel</strong> with direct application to 
            regulatory compliance and stakeholder reporting requirements.
          </p>
        </div>

        <div className="projects-content">
          <div className="projects-sidebar">
            <h3 className="sidebar-title">Featured Projects</h3>
            <div className="projects-list">
              {projects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  index={index}
                  isActive={activeProject === index}
                  onClick={setActiveProject}
                />
              ))}
            </div>
          </div>

          <div className="project-details">
            <div className="project-header">
              <div className="project-meta">
                <span className="project-category-badge">{activeProjectData.category}</span>
                <span className="project-client">{activeProjectData.client}</span>
              </div>
              <h3 className="project-title">{activeProjectData.title}</h3>
              <p className="project-subtitle">{activeProjectData.subtitle}</p>
            </div>

            <div className="project-technologies">
              <h4>Technologies Used</h4>
              <div className="tech-tags">
                {activeProjectData.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>

            <div className="project-overview">
              <h4>Project Overview</h4>
              <p>{activeProjectData.overview}</p>
            </div>

            <div className="project-sections">
              <div className="project-section">
                <h4>Key Challenges</h4>
                <ul className="project-list">
                  {activeProjectData.challenges.map((challenge, index) => (
                    <li key={index}>{challenge}</li>
                  ))}
                </ul>
              </div>

              <div className="project-section">
                <h4>Solutions Implemented</h4>
                <ul className="project-list">
                  {activeProjectData.solutions.map((solution, index) => (
                    <li key={index}>{solution}</li>
                  ))}
                </ul>
              </div>

              <div className="project-section">
                <h4>Key Results</h4>
                <ul className="project-list results">
                  {activeProjectData.results.map((result, index) => (
                    <li key={index}>{result}</li>
                  ))}
                </ul>
              </div>

              <div className="project-section regulatory-impact">
                <h4>🏛️ Regulatory Impact & Compliance</h4>
                <ul className="project-list regulatory">
                  {activeProjectData.regulatoryImpact.map((impact, index) => (
                    <li key={index}>{impact}</li>
                  ))}
                </ul>
              </div>

              {activeProjectData.technicalHighlights && (
                <div className="project-section technical-highlights">
                  <h4>⚡ Technical Excellence</h4>
                  <ul className="project-list technical">
                    {activeProjectData.technicalHighlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProjectData.businessValue && (
                <div className="project-section business-value">
                  <h4>💼 Business Impact</h4>
                  <ul className="project-list business">
                    {activeProjectData.businessValue.map((value, index) => (
                      <li key={index}>{value}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProjectData.awards && (
                <div className="project-section awards">
                  <h4>🏆 Recognition & Awards</h4>
                  <ul className="project-list awards">
                    {activeProjectData.awards.map((award, index) => (
                      <li key={index}>{award}</li>
                    ))}
                  </ul>
                </div>
              )}

              {activeProjectData.media && (
                <div className="project-section media">
                  <h4>📰 Media Coverage</h4>
                  <ul className="project-list media">
                    {activeProjectData.media.map((coverage, index) => (
                      <li key={index}>{coverage}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="project-links">
              {activeProjectData.liveDemo && (
                <a href={activeProjectData.liveDemo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
                  View Live Demo
                </a>
              )}
              {activeProjectData.sourceCode && (
                <a href={activeProjectData.sourceCode} className="btn btn-outline" target="_blank" rel="noopener noreferrer">
                  View Source Code
                </a>
              )}
              {activeProjectData.documentation && (
                <span className="documentation-note">
                  📄 {activeProjectData.documentation}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="projects-summary">
          <div className="summary-content">
            <h3 className="summary-title">Project Impact Summary</h3>
            <div className="impact-stats">
              <div className="impact-stat">
                <span className="stat-number">40K+</span>
                <span className="stat-label">Financial Records Analyzed</span>
              </div>
              <div className="impact-stat">
                <span className="stat-number">85%</span>
                <span className="stat-label">Risk Model Accuracy</span>
              </div>
              <div className="impact-stat">
                <span className="stat-number">40%</span>
                <span className="stat-label">Efficiency Improvement</span>
              </div>
              <div className="impact-stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Regulatory Compliance</span>
              </div>
            </div>
            <p className="summary-description">
              These projects demonstrate my ability to deliver <strong>regulatory-compliant solutions</strong> 
              that drive business value while maintaining the accuracy and governance standards required 
              in financial services environments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;