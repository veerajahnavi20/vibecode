import React, { useState } from 'react';

const Navigation = ({ onLayoutChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const layouts = [
    { id: 'cta', name: 'CTA Optimized', description: 'Focus on conversions and clicks' },
    { id: 'longform', name: 'Long Form Content', description: 'Engaging reading experience' },
    { id: 'ecommerce', name: 'E-commerce', description: 'Product showcase and sales' },
    { id: 'contact', name: 'Contact Page', description: 'Contact form and social media' },
    { id: 'portfolio', name: 'Portfolio Grid', description: 'Project showcase and filtering' }
  ];

  return (
    <nav className="navigation">
      <style jsx>{`
        .navigation {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #e2e8f0;
          z-index: 1000;
          padding: 1rem 2rem;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: #667eea;
          text-decoration: none;
        }

        .nav-menu {
          display: flex;
          gap: 2rem;
          align-items: center;
        }

        .nav-item {
          position: relative;
        }

        .nav-button {
          background: none;
          border: none;
          padding: 0.5rem 1rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          color: #4a5568;
          transition: all 0.3s ease;
        }

        .nav-button:hover {
          background: #f7fafc;
          color: #667eea;
        }

        .dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          min-width: 300px;
          padding: 1rem;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-10px);
          transition: all 0.3s ease;
        }

        .nav-item:hover .dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .dropdown-title {
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid #e2e8f0;
        }

        .layout-option {
          display: block;
          width: 100%;
          padding: 0.75rem;
          border: none;
          background: none;
          text-align: left;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.3s ease;
          margin-bottom: 0.5rem;
        }

        .layout-option:hover {
          background: #f7fafc;
        }

        .layout-name {
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 0.25rem;
        }

        .layout-description {
          font-size: 0.875rem;
          color: #718096;
        }

        .mobile-menu-button {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #4a5568;
        }

        @media (max-width: 768px) {
          .nav-menu {
            display: none;
          }

          .mobile-menu-button {
            display: block;
          }

          .nav-menu.mobile-open {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border-top: 1px solid #e2e8f0;
            padding: 1rem;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          }

          .dropdown {
            position: static;
            opacity: 1;
            visibility: visible;
            transform: none;
            box-shadow: none;
            border: none;
            padding: 0;
            margin-top: 1rem;
          }
        }
      `}</style>

      <div className="nav-container">
        <a href="#" className="logo">Layout Showcase</a>
        
        <div className={`nav-menu ${isOpen ? 'mobile-open' : ''}`}>
          <div className="nav-item">
            <button className="nav-button">Choose Layout</button>
            <div className="dropdown">
              <div className="dropdown-title">Select a Layout</div>
              {layouts.map(layout => (
                <button
                  key={layout.id}
                  className="layout-option"
                  onClick={() => {
                    onLayoutChange(layout.id);
                    setIsOpen(false);
                  }}
                >
                  <div className="layout-name">{layout.name}</div>
                  <div className="layout-description">{layout.description}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <button 
          className="mobile-menu-button"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>
    </nav>
  );
};

export default Navigation;