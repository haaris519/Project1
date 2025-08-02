import React from 'react';
import './Contact.css';

const Contact = () => {
  const contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'haaris519@gmail.com',
      action: 'mailto:haaris519@gmail.com',
      description: 'Preferred contact method - I respond within 24 hours'
    },
    {
      icon: '📱',
      label: 'Phone',
      value: '+1 (928) 255-7273',
      action: 'tel:+19282557273',
      description: 'Available for calls Monday-Friday, 9 AM - 6 PM MST'
    },
    {
      icon: '💼',
      label: 'LinkedIn',
      value: 'linkedin.com/in/haaris-saad-shaik',
      action: 'https://www.linkedin.com/in/haaris-saad-shaik',
      description: 'Connect with me for professional networking'
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Available for Chicago, IL',
      action: null,
      description: 'Ready to relocate immediately for the right opportunity'
    }
  ];

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <h2 className="section-title">Let's Connect</h2>
        
        <div className="contact-intro">
          <h3 className="contact-subtitle gradient-text">
            Ready to Drive Regulatory Excellence Together
          </h3>
          <p className="contact-description">
            I'm excited about the opportunity to contribute to your <strong>regulatory data and systems team</strong>. 
            With my expertise in <strong>SQL, Python, Excel, and regulatory compliance</strong>, 
            I'm ready to start immediately and make a meaningful impact on your risk management objectives.
          </p>
        </div>

        <div className="contact-content">
          <div className="contact-info-section">
            <h3 className="info-title">Get In Touch</h3>
            <div className="contact-cards">
              {contactInfo.map((info, index) => (
                <div key={index} className="contact-card">
                  <div className="contact-icon">{info.icon}</div>
                  <div className="contact-details">
                    <h4 className="contact-label">{info.label}</h4>
                    {info.action ? (
                      <a 
                        href={info.action} 
                        className="contact-value"
                        target={info.action.startsWith('http') ? '_blank' : '_self'}
                        rel={info.action.startsWith('http') ? 'noopener noreferrer' : ''}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <span className="contact-value">{info.value}</span>
                    )}
                    <p className="contact-description-small">{info.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;