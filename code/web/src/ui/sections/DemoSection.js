import React, { useState } from 'react'
import PropTypes from 'prop-types'

const DemoSection = ({ className = '' }) => {
  const [activeTab, setActiveTab] = useState('mobile')

  const demoTabs = [
    { id: 'mobile', label: '📱 Mobile', width: '375px' },
    { id: 'tablet', label: '📱 Tablet', width: '768px' },
    { id: 'desktop', label: '💻 Desktop', width: '1200px' }
  ]

  return (
    <section className={`demo-section ${className}`}>
      <div className="demo-container">
        <div className="section-header">
          <h2>See It In Action</h2>
          <p>Experience how our responsive design adapts to different screen sizes</p>
        </div>
        
        <div className="demo-tabs">
          {demoTabs.map(tab => (
            <button
              key={tab.id}
              className={`demo-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="demo-frame-container">
          <div 
            className="demo-frame"
            style={{ maxWidth: demoTabs.find(tab => tab.id === activeTab)?.width }}
          >
            <div className="demo-content">
              <div className="demo-header">
                <div className="demo-logo">Responsive Website</div>
                <div className="demo-nav">
                  <a href="#home">Home</a>
                  <a href="#about">About</a>
                  <a href="#services">Services</a>
                  <a href="#contact">Contact</a>
                </div>
              </div>
              
              <div className="demo-hero">
                <h3>Welcome to Our Site</h3>
                <p>This is how the content adapts to different screen sizes.</p>
                <button className="demo-btn">Get Started</button>
              </div>
              
              <div className="demo-features">
                <div className="demo-feature">
                  <span className="demo-icon">📱</span>
                  <h4>Mobile First</h4>
                  <p>Optimized for mobile devices</p>
                </div>
                <div className="demo-feature">
                  <span className="demo-icon">💻</span>
                  <h4>Desktop Ready</h4>
                  <p>Perfect on larger screens</p>
                </div>
                <div className="demo-feature">
                  <span className="demo-icon">⚡</span>
                  <h4>Fast & Smooth</h4>
                  <p>Lightning fast performance</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="demo-info">
          <h3>Responsive Features</h3>
          <div className="feature-list">
            <div className="feature-item">
              <span className="feature-check">✅</span>
              <span>Flexible grid layouts that adapt to screen size</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✅</span>
              <span>Touch-friendly navigation for mobile devices</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✅</span>
              <span>Optimized typography for all screen sizes</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✅</span>
              <span>Smooth animations and transitions</span>
            </div>
            <div className="feature-item">
              <span className="feature-check">✅</span>
              <span>Fast loading times across all devices</span>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .demo-section {
          padding: 4rem 0;
          background: #f8f9fa;
        }

        .demo-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .section-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-header h2 {
          font-size: 2.5rem;
          font-weight: 700;
          color: #2c3e50;
          margin: 0 0 1rem 0;
        }

        .section-header p {
          font-size: 1.1rem;
          color: #7f8c8d;
          margin: 0;
        }

        .demo-tabs {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .demo-tab {
          padding: 0.75rem 1.5rem;
          border: 2px solid #e1e8ed;
          background: white;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .demo-tab.active {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-color: #667eea;
        }

        .demo-tab:hover:not(.active) {
          border-color: #667eea;
          background: #f8f9fa;
        }

        .demo-frame-container {
          display: flex;
          justify-content: center;
          margin-bottom: 3rem;
        }

        .demo-frame {
          width: 100%;
          background: white;
          border-radius: 12px;
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          transition: max-width 0.3s ease;
        }

        .demo-content {
          padding: 1rem;
        }

        .demo-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1rem;
          border-bottom: 1px solid #e1e8ed;
          margin-bottom: 1rem;
        }

        .demo-logo {
          font-weight: 700;
          color: #667eea;
          font-size: 1.1rem;
        }

        .demo-nav {
          display: flex;
          gap: 1rem;
        }

        .demo-nav a {
          color: #7f8c8d;
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.3s ease;
        }

        .demo-nav a:hover {
          color: #667eea;
        }

        .demo-hero {
          text-align: center;
          padding: 2rem 0;
        }

        .demo-hero h3 {
          font-size: 1.5rem;
          color: #2c3e50;
          margin: 0 0 1rem 0;
        }

        .demo-hero p {
          color: #7f8c8d;
          margin: 0 0 1.5rem 0;
        }

        .demo-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 8px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .demo-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }

        .demo-features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
          gap: 1rem;
          margin-top: 2rem;
        }

        .demo-feature {
          text-align: center;
          padding: 1rem;
          background: #f8f9fa;
          border-radius: 8px;
        }

        .demo-icon {
          font-size: 2rem;
          display: block;
          margin-bottom: 0.5rem;
        }

        .demo-feature h4 {
          font-size: 1rem;
          color: #2c3e50;
          margin: 0 0 0.5rem 0;
        }

        .demo-feature p {
          font-size: 0.9rem;
          color: #7f8c8d;
          margin: 0;
        }

        .demo-info {
          text-align: center;
        }

        .demo-info h3 {
          font-size: 1.5rem;
          color: #2c3e50;
          margin: 0 0 1.5rem 0;
        }

        .feature-list {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
          max-width: 800px;
          margin: 0 auto;
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem;
          background: white;
          border-radius: 8px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .feature-check {
          font-size: 1.2rem;
        }

        @media (max-width: 768px) {
          .demo-section {
            padding: 2rem 0;
          }

          .section-header h2 {
            font-size: 2rem;
          }

          .demo-tabs {
            flex-direction: column;
            align-items: center;
          }

          .demo-tab {
            width: 200px;
          }

          .demo-header {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          .demo-nav {
            flex-wrap: wrap;
            justify-content: center;
          }

          .demo-features {
            grid-template-columns: 1fr;
          }

          .feature-list {
            grid-template-columns: 1fr;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .demo-features {
            grid-template-columns: repeat(2, 1fr);
          }

          .feature-list {
            grid-template-columns: repeat(2, 1fr);
          }
        }
      `}</style>
    </section>
  )
}

DemoSection.propTypes = {
  className: PropTypes.string
}

export default DemoSection