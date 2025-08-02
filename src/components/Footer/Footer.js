import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-simple">
            <div className="footer-info">
              <h3 className="footer-name">Shaik Haaris Saad</h3>
              <p className="footer-title">Regulatory Data Analyst</p>
              <p className="footer-description">
                Ready to contribute to your regulatory data and systems team with expertise in SQL, Python, and regulatory analytics.
              </p>
            </div>
            
            <div className="footer-contact">
              <a href="mailto:haaris519@gmail.com" className="footer-link">haaris519@gmail.com</a>
              <span className="footer-separator">•</span>
              <a href="tel:+19282557273" className="footer-link">+1 (928) 255-7273</a>
              <span className="footer-separator">•</span>
              <a href="https://www.linkedin.com/in/haaris-saad-shaik" target="_blank" rel="noopener noreferrer" className="footer-link">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; {currentYear} Shaik Haaris Saad. All rights reserved.</p>
            </div>
            
            <button 
              onClick={scrollToTop}
              className="scroll-top-btn"
              title="Back to top"
            >
              ↑ Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;