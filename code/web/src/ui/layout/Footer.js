import React from 'react'
import PropTypes from 'prop-types'

const Footer = ({ className = '' }) => {
  return (
    <footer className={`footer ${className}`}>
      <div className="footer-container">
        <div className="footer-section">
          <h3>About Us</h3>
          <p>We create amazing digital experiences that work seamlessly across all devices.</p>
        </div>
        
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        
        <div className="footer-section">
          <h3>Contact Info</h3>
          <div className="contact-info">
            <p>📧 info@responsivewebsite.com</p>
            <p>📞 +1 (555) 123-4567</p>
            <p>📍 123 Main St, City, State 12345</p>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#" aria-label="Facebook">📘</a>
            <a href="#" aria-label="Twitter">🐦</a>
            <a href="#" aria-label="Instagram">📷</a>
            <a href="#" aria-label="LinkedIn">💼</a>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 Responsive Website. All rights reserved.</p>
      </div>

      <style jsx>{`
        .footer {
          background: #2c3e50;
          color: white;
          padding: 3rem 0 1rem;
          margin-top: auto;
        }

        .footer-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .footer-section h3 {
          margin: 0 0 1rem 0;
          font-size: 1.25rem;
          font-weight: 600;
          color: #ecf0f1;
        }

        .footer-section p {
          margin: 0.5rem 0;
          line-height: 1.6;
          color: #bdc3c7;
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin: 0.5rem 0;
        }

        .footer-links a {
          color: #bdc3c7;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .footer-links a:hover {
          color: #3498db;
        }

        .contact-info p {
          margin: 0.5rem 0;
          font-size: 0.9rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }

        .social-links a {
          display: inline-block;
          font-size: 1.5rem;
          transition: transform 0.3s ease;
        }

        .social-links a:hover {
          transform: scale(1.2);
        }

        .footer-bottom {
          border-top: 1px solid #34495e;
          margin-top: 2rem;
          padding-top: 1rem;
          text-align: center;
        }

        .footer-bottom p {
          margin: 0;
          color: #95a5a6;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .footer {
            padding: 2rem 0 1rem;
          }

          .footer-container {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .footer-section {
            text-align: center;
          }

          .social-links {
            justify-content: center;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .footer-container {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </footer>
  )
}

Footer.propTypes = {
  className: PropTypes.string
}

export default Footer