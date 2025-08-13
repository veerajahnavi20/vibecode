import React from 'react'
import PropTypes from 'prop-types'

const HeroSection = ({ 
  title = 'Welcome to Our Responsive Website',
  subtitle = 'Experience seamless design across all devices',
  ctaText = 'Get Started',
  ctaLink = '#contact',
  className = '' 
}) => {
  return (
    <section id="home" className={`hero-section ${className}`}>
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">{title}</h1>
          <p className="hero-subtitle">{subtitle}</p>
          <div className="hero-features">
            <div className="feature">
              <span className="feature-icon">📱</span>
              <span>Mobile Optimized</span>
            </div>
            <div className="feature">
              <span className="feature-icon">💻</span>
              <span>Desktop Ready</span>
            </div>
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <span>Fast Loading</span>
            </div>
          </div>
          <a href={ctaLink} className="hero-cta">
            {ctaText}
          </a>
        </div>
        
        <div className="hero-visual">
          <div className="device-mockup">
            <div className="device device--mobile">
              <div className="device-screen"></div>
            </div>
            <div className="device device--tablet">
              <div className="device-screen"></div>
            </div>
            <div className="device device--desktop">
              <div className="device-screen"></div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          padding: 4rem 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          min-height: 80vh;
          display: flex;
          align-items: center;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
          align-items: center;
        }

        .hero-title {
          font-size: 3rem;
          font-weight: 700;
          margin: 0 0 1rem 0;
          line-height: 1.2;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          margin: 0 0 2rem 0;
          opacity: 0.9;
          line-height: 1.6;
        }

        .hero-features {
          display: flex;
          gap: 2rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
        }

        .feature-icon {
          font-size: 1.5rem;
        }

        .hero-cta {
          display: inline-block;
          background: white;
          color: #667eea;
          padding: 1rem 2rem;
          text-decoration: none;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1.1rem;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        }

        .hero-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
        }

        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .device-mockup {
          position: relative;
          display: flex;
          gap: 1rem;
          align-items: flex-end;
        }

        .device {
          background: #2c3e50;
          border-radius: 8px;
          position: relative;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
        }

        .device--mobile {
          width: 60px;
          height: 120px;
          border-radius: 12px;
        }

        .device--tablet {
          width: 100px;
          height: 140px;
          border-radius: 10px;
        }

        .device--desktop {
          width: 160px;
          height: 100px;
          border-radius: 8px;
        }

        .device-screen {
          position: absolute;
          top: 4px;
          left: 4px;
          right: 4px;
          bottom: 4px;
          background: linear-gradient(45deg, #3498db, #9b59b6);
          border-radius: 4px;
          opacity: 0.8;
        }

        @media (max-width: 768px) {
          .hero-section {
            padding: 2rem 0;
            min-height: 60vh;
          }

          .hero-container {
            grid-template-columns: 1fr;
            gap: 2rem;
            text-align: center;
          }

          .hero-title {
            font-size: 2rem;
          }

          .hero-subtitle {
            font-size: 1.1rem;
          }

          .hero-features {
            justify-content: center;
            gap: 1rem;
          }

          .device-mockup {
            gap: 0.5rem;
          }

          .device--mobile {
            width: 40px;
            height: 80px;
          }

          .device--tablet {
            width: 70px;
            height: 100px;
          }

          .device--desktop {
            width: 120px;
            height: 80px;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .hero-title {
            font-size: 2.5rem;
          }

          .hero-features {
            gap: 1.5rem;
          }
        }
      `}</style>
    </section>
  )
}

HeroSection.propTypes = {
  title: PropTypes.string,
  subtitle: PropTypes.string,
  ctaText: PropTypes.string,
  ctaLink: PropTypes.string,
  className: PropTypes.string
}

export default HeroSection