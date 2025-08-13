import React from 'react';
import styled from 'styled-jsx/style';

const CTAOptimizedLayout = ({ children, primaryCTA, secondaryCTA, heroTitle, heroSubtitle }) => {
  return (
    <div className="cta-layout">
      <style jsx>{`
        .cta-layout {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .hero-section {
          padding: 4rem 2rem;
          text-align: center;
          max-width: 1200px;
          margin: 0 auto;
        }

        .hero-title {
          font-size: 3.5rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          line-height: 1.2;
          background: linear-gradient(45deg, #fff, #f0f0f0);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.25rem;
          margin-bottom: 3rem;
          opacity: 0.9;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .cta-container {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
          margin-bottom: 4rem;
        }

        .cta-button {
          padding: 1rem 2rem;
          border: none;
          border-radius: 50px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
          position: relative;
          overflow: hidden;
        }

        .cta-primary {
          background: linear-gradient(45deg, #ff6b6b, #ee5a24);
          color: white;
          box-shadow: 0 10px 30px rgba(255, 107, 107, 0.3);
        }

        .cta-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(255, 107, 107, 0.4);
        }

        .cta-secondary {
          background: transparent;
          color: white;
          border: 2px solid white;
        }

        .cta-secondary:hover {
          background: white;
          color: #667eea;
          transform: translateY(-3px);
        }

        .content-section {
          background: white;
          color: #333;
          padding: 4rem 2rem;
        }

        .content-grid {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          background: #f8f9fa;
          padding: 2rem;
          border-radius: 15px;
          text-align: center;
          transition: transform 0.3s ease;
          border: 1px solid #e9ecef;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .feature-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(45deg, #667eea, #764ba2);
          border-radius: 50%;
          margin: 0 auto 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          color: white;
        }

        .floating-cta {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          background: linear-gradient(45deg, #ff6b6b, #ee5a24);
          color: white;
          padding: 1rem 1.5rem;
          border-radius: 50px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 1000;
        }

        .floating-cta:hover {
          transform: scale(1.05);
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .cta-container {
            flex-direction: column;
            align-items: center;
          }
          
          .cta-button {
            width: 100%;
            max-width: 300px;
          }
        }
      `}</style>

      <section className="hero-section">
        <h1 className="hero-title">{heroTitle}</h1>
        <p className="hero-subtitle">{heroSubtitle}</p>
        
        <div className="cta-container">
          {primaryCTA && (
            <a href={primaryCTA.href} className="cta-button cta-primary">
              {primaryCTA.text}
            </a>
          )}
          {secondaryCTA && (
            <a href={secondaryCTA.href} className="cta-button cta-secondary">
              {secondaryCTA.text}
            </a>
          )}
        </div>
      </section>

      <section className="content-section">
        <div className="content-grid">
          {children}
        </div>
      </section>

      <div className="floating-cta" onClick={() => primaryCTA?.onClick?.()}>
        {primaryCTA?.text || 'Get Started'}
      </div>
    </div>
  );
};

export default CTAOptimizedLayout;