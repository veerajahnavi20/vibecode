import React, { useState } from 'react';

const PortfolioGridLayout = ({ children, portfolioItems, categories }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedItem, setSelectedItem] = useState(null);

  const defaultCategories = ['all', 'web design', 'mobile apps', 'branding', 'photography', 'illustration'];
  const cats = categories || defaultCategories;

  const filteredItems = portfolioItems?.filter(item => 
    selectedCategory === 'all' || item.category === selectedCategory
  ) || [];

  return (
    <div className="portfolio-layout">
      <style jsx>{`
        .portfolio-layout {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: #f8fafc;
          min-height: 100vh;
        }

        .hero-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 4rem 2rem;
          text-align: center;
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
          margin: 0 auto;
        }

        .main-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 3rem 2rem;
        }

        .filters-section {
          text-align: center;
          margin-bottom: 3rem;
        }

        .filter-buttons {
          display: flex;
          justify-content: center;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .filter-button {
          padding: 0.75rem 1.5rem;
          border: 2px solid #e2e8f0;
          background: white;
          color: #4a5568;
          border-radius: 25px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
          font-size: 0.9rem;
        }

        .filter-button.active {
          background: linear-gradient(45deg, #667eea, #764ba2);
          color: white;
          border-color: #667eea;
        }

        .filter-button:hover {
          border-color: #667eea;
          color: #667eea;
        }

        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .portfolio-item {
          background: white;
          border-radius: 15px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          transition: all 0.3s ease;
          cursor: pointer;
          position: relative;
        }

        .portfolio-item:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
        }

        .portfolio-image {
          width: 100%;
          height: 250px;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .portfolio-item:hover .portfolio-image {
          transform: scale(1.05);
        }

        .portfolio-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.9), rgba(118, 75, 162, 0.9));
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: all 0.3s ease;
        }

        .portfolio-item:hover .portfolio-overlay {
          opacity: 1;
        }

        .overlay-content {
          text-align: center;
          color: white;
        }

        .overlay-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .overlay-category {
          font-size: 0.9rem;
          opacity: 0.9;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .portfolio-info {
          padding: 1.5rem;
        }

        .portfolio-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #2d3748;
        }

        .portfolio-category {
          color: #667eea;
          font-size: 0.9rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1rem;
        }

        .portfolio-description {
          color: #718096;
          font-size: 0.9rem;
          line-height: 1.6;
          margin-bottom: 1rem;
        }

        .portfolio-tags {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .portfolio-tag {
          background: #f7fafc;
          color: #4a5568;
          padding: 0.25rem 0.75rem;
          border-radius: 15px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 2rem;
        }

        .modal-content {
          background: white;
          border-radius: 15px;
          max-width: 800px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
        }

        .modal-close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(0, 0, 0, 0.5);
          color: white;
          border: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 1.2rem;
          z-index: 10;
        }

        .modal-image {
          width: 100%;
          height: 300px;
          object-fit: cover;
        }

        .modal-info {
          padding: 2rem;
        }

        .modal-title {
          font-size: 2rem;
          font-weight: 700;
          margin-bottom: 1rem;
          color: #2d3748;
        }

        .modal-category {
          color: #667eea;
          font-size: 1rem;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1rem;
        }

        .modal-description {
          color: #4a5568;
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .modal-details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .detail-item {
          background: #f7fafc;
          padding: 1rem;
          border-radius: 8px;
        }

        .detail-label {
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 0.5rem;
        }

        .detail-value {
          color: #718096;
        }

        .modal-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .modal-button {
          padding: 0.75rem 1.5rem;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
        }

        .modal-button.primary {
          background: linear-gradient(45deg, #667eea, #764ba2);
          color: white;
        }

        .modal-button.secondary {
          background: #e2e8f0;
          color: #4a5568;
        }

        .modal-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        }

        .stats-section {
          background: white;
          padding: 3rem 2rem;
          border-radius: 15px;
          text-align: center;
          margin-bottom: 3rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 2rem;
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-size: 3rem;
          font-weight: 800;
          color: #667eea;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: #718096;
          font-weight: 500;
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }

          .portfolio-grid {
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 1rem;
          }

          .filter-buttons {
            flex-direction: column;
            align-items: center;
          }

          .modal-content {
            margin: 1rem;
            max-height: 95vh;
          }

          .modal-info {
            padding: 1.5rem;
          }

          .modal-title {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <div className="hero-section">
        <h1 className="hero-title">Our Portfolio</h1>
        <p className="hero-subtitle">
          Explore our latest work and creative projects that showcase our expertise and passion for design.
        </p>
      </div>

      <div className="main-content">
        <div className="filters-section">
          <div className="filter-buttons">
            {cats.map(category => (
              <button
                key={category}
                className={`filter-button ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="stats-section">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">{portfolioItems?.length || 0}</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">{cats.length - 1}</div>
              <div className="stat-label">Categories</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Experience</div>
            </div>
          </div>
        </div>

        <div className="portfolio-grid">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id || index} 
              className="portfolio-item"
              onClick={() => setSelectedItem(item)}
            >
              <img 
                src={item.image} 
                alt={item.title}
                className="portfolio-image"
              />
              
              <div className="portfolio-overlay">
                <div className="overlay-content">
                  <div className="overlay-title">{item.title}</div>
                  <div className="overlay-category">{item.category}</div>
                </div>
              </div>
              
              <div className="portfolio-info">
                <h3 className="portfolio-title">{item.title}</h3>
                <div className="portfolio-category">{item.category}</div>
                <p className="portfolio-description">{item.description}</p>
                
                {item.tags && (
                  <div className="portfolio-tags">
                    {item.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="portfolio-tag">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {selectedItem && (
          <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button 
                className="modal-close"
                onClick={() => setSelectedItem(null)}
              >
                ×
              </button>
              
              <img 
                src={selectedItem.image} 
                alt={selectedItem.title}
                className="modal-image"
              />
              
              <div className="modal-info">
                <h2 className="modal-title">{selectedItem.title}</h2>
                <div className="modal-category">{selectedItem.category}</div>
                <p className="modal-description">{selectedItem.description}</p>
                
                {selectedItem.details && (
                  <div className="modal-details">
                    {Object.entries(selectedItem.details).map(([key, value]) => (
                      <div key={key} className="detail-item">
                        <div className="detail-label">{key}</div>
                        <div className="detail-value">{value}</div>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="modal-actions">
                  {selectedItem.liveUrl && (
                    <a 
                      href={selectedItem.liveUrl} 
                      className="modal-button primary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Live Project
                    </a>
                  )}
                  {selectedItem.githubUrl && (
                    <a 
                      href={selectedItem.githubUrl} 
                      className="modal-button secondary"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View Code
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {children}
      </div>
    </div>
  );
};

export default PortfolioGridLayout;