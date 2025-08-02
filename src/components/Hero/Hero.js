import React, { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const roles = [
    'Regulatory Data Analyst',
    'Risk Analytics Specialist', 
    'Financial Data Expert',
    'Compliance Reporting Pro'
  ];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    let timeout;

    if (isTyping && typedText.length < currentRole.length) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 100);
    } else if (isTyping && typedText.length === currentRole.length) {
      timeout = setTimeout(() => {
        setIsTyping(false);
      }, 2000);
    } else if (!isTyping && typedText.length > 0) {
      timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length - 1));
      }, 50);
    } else if (!isTyping && typedText.length === 0) {
      setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
      setIsTyping(true);
    }

    return () => clearTimeout(timeout);
  }, [typedText, isTyping, currentRoleIndex, roles]);

  const scrollToContact = () => {
    console.log('Contact button clicked!');
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.error('Contact section not found!');
    }
  };

  const scrollToProjects = () => {
    console.log('Projects button clicked!');
    const projectsSection = document.getElementById('projects');
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      console.error('Projects section not found!');
    }
  };

  return (
    <section id="home" className="hero">
      <div className="hero-background">
        <div className="hero-pattern"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-greeting">
              <span className="greeting-text">Hello, I'm</span>
            </div>
            
            <h1 className="hero-name">
              <span className="first-name">Shaik Haaris</span>
              <span className="last-name gradient-text">Saad</span>
            </h1>
            
            <div className="hero-role">
              <span className="role-prefix">I'm a </span>
              <span className="role-text gradient-accent-text">{typedText}</span>
              <span className="cursor">|</span>
            </div>
            
            <p className="hero-description">
              <strong>M.S. Business Analytics Graduate</strong> specializing in <strong>regulatory reporting, 
              risk management, and financial data systems</strong>. Expert in <strong>SQL, Python, and Excel</strong> 
              with proven experience in banking analytics, compliance reporting, and stakeholder communication. 
              Ready to drive accurate regulatory solutions and risk insights.
            </p>
            
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">40K+</span>
                <span className="stat-label">Records Analyzed</span>
              </div>
              <div className="stat">
                <span className="stat-number">85%</span>
                <span className="stat-label">Model Accuracy</span>
              </div>
              <div className="stat">
                <span className="stat-number">2.3x</span>
                <span className="stat-label">Insight Impact</span>
              </div>
            </div>
            
            <div className="hero-cta">
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  scrollToContact();
                }} 
                className="btn btn-primary"
                type="button"
              >
                Get In Touch
              </button>
              <button 
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  scrollToProjects();
                }} 
                className="btn btn-outline"
                type="button"
              >
                View My Work
              </button>
            </div>
            
            <div className="hero-contact-info">
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <span>haaris519@gmail.com</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📱</span>
                <span>+1 (928) 255-7273</span>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <span>Available for Chicago, IL</span>
              </div>
            </div>
          </div>
          
          <div className="hero-visual">
            <div className="hero-card">
              <div className="card-header">
                <div className="card-title">Regulatory Analytics Dashboard</div>
                <div className="card-status">Live Data</div>
              </div>
              <div className="card-content">
                <div className="data-visualization">
                  <div className="chart-placeholder">
                    <div className="chart-bars">
                      <div className="bar" style={{height: '60%'}}></div>
                      <div className="bar" style={{height: '80%'}}></div>
                      <div className="bar" style={{height: '45%'}}></div>
                      <div className="bar" style={{height: '90%'}}></div>
                      <div className="bar" style={{height: '70%'}}></div>
                    </div>
                  </div>
                  <div className="metrics">
                    <div className="metric">
                      <span className="metric-label">Risk Score</span>
                      <span className="metric-value success">Low</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Compliance</span>
                      <span className="metric-value success">98.5%</span>
                    </div>
                    <div className="metric">
                      <span className="metric-label">Data Quality</span>
                      <span className="metric-value success">Excellent</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;