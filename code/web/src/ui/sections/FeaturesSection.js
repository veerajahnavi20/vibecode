import React from 'react'
import PropTypes from 'prop-types'

const FeaturesSection = ({ className = '' }) => {
  const features = [
    {
      icon: '📱',
      title: 'Mobile First Design',
      description: 'Built with mobile users in mind, ensuring perfect functionality on smartphones and tablets.'
    },
    {
      icon: '💻',
      title: 'Desktop Optimized',
      description: 'Fully responsive design that looks and works great on desktop and laptop computers.'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Optimized for speed with minimal loading times and smooth interactions.'
    },
    {
      icon: '🎨',
      title: 'Modern UI/UX',
      description: 'Beautiful, intuitive interface designed with the latest user experience principles.'
    },
    {
      icon: '🔒',
      title: 'Secure & Reliable',
      description: 'Built with security best practices and reliable hosting infrastructure.'
    },
    {
      icon: '📊',
      title: 'Analytics Ready',
      description: 'Integrated analytics to track performance and user engagement across all devices.'
    }
  ]

  return (
    <section id="services" className={`features-section ${className}`}>
      <div className="features-container">
        <div className="section-header">
          <h2>Why Choose Our Responsive Design?</h2>
          <p>Experience the perfect blend of functionality and aesthetics across all your devices</p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .features-section {
          padding: 4rem 0;
          background: #f8f9fa;
        }

        .features-container {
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
          max-width: 600px;
          margin: 0 auto;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          background: white;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          text-align: center;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          display: block;
        }

        .feature-title {
          font-size: 1.25rem;
          font-weight: 600;
          color: #2c3e50;
          margin: 0 0 1rem 0;
        }

        .feature-description {
          color: #7f8c8d;
          line-height: 1.6;
          margin: 0;
        }

        @media (max-width: 768px) {
          .features-section {
            padding: 2rem 0;
          }

          .section-header h2 {
            font-size: 2rem;
          }

          .section-header p {
            font-size: 1rem;
          }

          .features-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .feature-card {
            padding: 1.5rem;
          }

          .feature-icon {
            font-size: 2.5rem;
          }
        }

        @media (min-width: 769px) and (max-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1025px) {
          .features-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  )
}

FeaturesSection.propTypes = {
  className: PropTypes.string
}

export default FeaturesSection