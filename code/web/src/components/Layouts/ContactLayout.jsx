import React, { useState } from 'react';

const ContactLayout = ({ children, contactInfo, socialLinks }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      alert('Thank you for your message! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  const defaultContactInfo = {
    address: '123 Business Street, Suite 100, City, State 12345',
    phone: '+1 (555) 123-4567',
    email: 'hello@company.com',
    hours: 'Monday - Friday: 9:00 AM - 6:00 PM'
  };

  const defaultSocialLinks = [
    { name: 'Facebook', icon: '📘', url: 'https://facebook.com' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
    { name: 'Instagram', icon: '📷', url: 'https://instagram.com' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
    { name: 'YouTube', icon: '📺', url: 'https://youtube.com' }
  ];

  const contact = contactInfo || defaultContactInfo;
  const social = socialLinks || defaultSocialLinks;

  return (
    <div className="contact-layout">
      <style jsx>{`
        .contact-layout {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 100vh;
          color: white;
        }

        .hero-section {
          text-align: center;
          padding: 4rem 2rem;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          opacity: 0.9;
          max-width: 600px;
          margin: 0 auto 3rem;
        }

        .main-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem 4rem;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .contact-form-section {
          background: white;
          color: #2d3748;
          padding: 3rem;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
        }

        .form-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 2rem;
          color: #1a202c;
        }

        .form-group {
          margin-bottom: 1.5rem;
        }

        .form-label {
          display: block;
          margin-bottom: 0.5rem;
          font-weight: 600;
          color: #4a5568;
        }

        .form-input,
        .form-textarea {
          width: 100%;
          padding: 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          font-size: 1rem;
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .form-input:focus,
        .form-textarea:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .form-textarea {
          min-height: 120px;
          resize: vertical;
        }

        .submit-button {
          background: linear-gradient(45deg, #667eea, #764ba2);
          color: white;
          border: none;
          padding: 1rem 2rem;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          width: 100%;
        }

        .submit-button:hover:not(:disabled) {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        }

        .submit-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .contact-info-section {
          padding: 2rem 0;
        }

        .info-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          padding: 2rem;
          border-radius: 15px;
          margin-bottom: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .info-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .info-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
          padding: 0.75rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .info-item:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateX(5px);
        }

        .info-icon {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.2rem;
        }

        .info-text {
          flex: 1;
        }

        .info-label {
          font-weight: 600;
          margin-bottom: 0.25rem;
        }

        .info-value {
          opacity: 0.9;
          font-size: 0.9rem;
        }

        .social-section {
          margin-top: 3rem;
        }

        .social-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .social-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
          gap: 1rem;
        }

        .social-link {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 15px;
          text-decoration: none;
          color: white;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .social-link:hover {
          background: rgba(255, 255, 255, 0.2);
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }

        .social-icon {
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .social-name {
          font-size: 0.8rem;
          font-weight: 600;
          text-align: center;
        }

        .map-section {
          margin-top: 4rem;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
        }

        .map-placeholder {
          height: 300px;
          background: linear-gradient(45deg, #e2e8f0, #cbd5e0);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #4a5568;
          font-size: 1.2rem;
          font-weight: 600;
        }

        .success-message {
          background: #48bb78;
          color: white;
          padding: 1rem;
          border-radius: 10px;
          margin-bottom: 1rem;
          text-align: center;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }

          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .contact-form-section {
            padding: 2rem;
          }

          .social-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>

      <div className="hero-section">
        <h1 className="hero-title">Get in Touch</h1>
        <p className="hero-subtitle">
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </div>

      <div className="main-content">
        <div className="contact-grid">
          <div className="contact-form-section">
            <h2 className="form-title">Send us a Message</h2>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="subject">Subject *</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  className="form-input"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="message">Message *</label>
                <textarea
                  id="message"
                  name="message"
                  className="form-textarea"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <button 
                type="submit" 
                className="submit-button"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          <div className="contact-info-section">
            <div className="info-card">
              <h3 className="info-title">📍 Contact Information</h3>
              
              <div className="info-item">
                <div className="info-icon">🏢</div>
                <div className="info-text">
                  <div className="info-label">Address</div>
                  <div className="info-value">{contact.address}</div>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📞</div>
                <div className="info-text">
                  <div className="info-label">Phone</div>
                  <div className="info-value">{contact.phone}</div>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">✉️</div>
                <div className="info-text">
                  <div className="info-label">Email</div>
                  <div className="info-value">{contact.email}</div>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">🕒</div>
                <div className="info-text">
                  <div className="info-label">Business Hours</div>
                  <div className="info-value">{contact.hours}</div>
                </div>
              </div>
            </div>

            <div className="social-section">
              <h3 className="social-title">Follow Us</h3>
              <div className="social-grid">
                {social.map((platform, index) => (
                  <a
                    key={index}
                    href={platform.url}
                    className="social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="social-icon">{platform.icon}</div>
                    <div className="social-name">{platform.name}</div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="map-section">
          <div className="map-placeholder">
            📍 Interactive Map Coming Soon
          </div>
        </div>

        {children}
      </div>
    </div>
  );
};

export default ContactLayout;