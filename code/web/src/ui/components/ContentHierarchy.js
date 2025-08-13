import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import { trackUserBehavior } from '../../modules/analytics/analyticsActions';

const ContentHierarchy = ({ trackUserBehavior, userData }) => {
  const [activeSection, setActiveSection] = useState('featured');
  const [expandedItems, setExpandedItems] = useState(new Set());

  const contentStructure = {
    featured: {
      title: 'Featured Content',
      icon: '⭐',
      priority: 'high',
      items: [
        {
          id: 'seasonal-crafts',
          title: 'Seasonal Craft Projects',
          description: 'Get ready for the holidays with these festive DIY ideas',
          image: '🎄',
          category: 'seasonal',
          difficulty: 'beginner',
          timeEstimate: '2-3 hours',
          materials: ['Paper', 'Glue', 'Scissors'],
          engagement: 'high'
        },
        {
          id: 'beginner-guides',
          title: 'Beginner\'s Guide to Crafting',
          description: 'Start your crafting journey with these essential tutorials',
          image: '📚',
          category: 'tutorials',
          difficulty: 'beginner',
          timeEstimate: '30-60 min',
          materials: ['Basic supplies'],
          engagement: 'high'
        },
        {
          id: 'trending-projects',
          title: 'Trending Projects',
          description: 'What\'s hot in the crafting community right now',
          image: '🔥',
          category: 'trending',
          difficulty: 'mixed',
          timeEstimate: '1-4 hours',
          materials: ['Various'],
          engagement: 'high'
        }
      ]
    },
    categories: {
      title: 'Browse by Category',
      icon: '📂',
      priority: 'medium',
      items: [
        {
          id: 'paper-crafts',
          title: 'Paper Crafts',
          description: 'Scrapbooking, card making, origami, and more',
          image: '📄',
          subcategories: ['Scrapbooking', 'Card Making', 'Origami', 'Paper Flowers'],
          itemCount: 150,
          popularity: 'high'
        },
        {
          id: 'yarn-crafts',
          title: 'Yarn & Knitting',
          description: 'Knitting, crochet, and yarn-based projects',
          image: '🧶',
          subcategories: ['Knitting', 'Crochet', 'Amigurumi', 'Accessories'],
          itemCount: 200,
          popularity: 'high'
        },
        {
          id: 'fabric-sewing',
          title: 'Fabric & Sewing',
          description: 'Sewing projects, quilting, and fabric crafts',
          image: '🧵',
          subcategories: ['Sewing', 'Quilting', 'Embroidery', 'Home Decor'],
          itemCount: 180,
          popularity: 'medium'
        },
        {
          id: 'painting-art',
          title: 'Painting & Art',
          description: 'Painting, drawing, and artistic projects',
          image: '🎨',
          subcategories: ['Acrylic Painting', 'Watercolor', 'Drawing', 'Mixed Media'],
          itemCount: 120,
          popularity: 'medium'
        }
      ]
    },
    skillLevel: {
      title: 'Browse by Skill Level',
      icon: '📊',
      priority: 'medium',
      items: [
        {
          id: 'beginner-projects',
          title: 'Beginner Projects',
          description: 'Perfect for those just starting their crafting journey',
          image: '🌱',
          difficulty: 'beginner',
          projectCount: 300,
          avgTime: '30-60 min',
          features: ['Step-by-step instructions', 'Video tutorials', 'Basic supplies only']
        },
        {
          id: 'intermediate-projects',
          title: 'Intermediate Projects',
          description: 'For crafters with some experience looking to expand their skills',
          image: '🌿',
          difficulty: 'intermediate',
          projectCount: 250,
          avgTime: '1-3 hours',
          features: ['Advanced techniques', 'Detailed instructions', 'Some specialized tools']
        },
        {
          id: 'advanced-projects',
          title: 'Advanced Projects',
          description: 'Complex projects for experienced crafters',
          image: '🌳',
          difficulty: 'advanced',
          projectCount: 100,
          avgTime: '3-8 hours',
          features: ['Complex techniques', 'Professional results', 'Specialized equipment']
        }
      ]
    },
    inspiration: {
      title: 'Inspiration & Ideas',
      icon: '💡',
      priority: 'low',
      items: [
        {
          id: 'color-palettes',
          title: 'Color Palettes',
          description: 'Beautiful color combinations for your projects',
          image: '🎨',
          type: 'inspiration',
          paletteCount: 50
        },
        {
          id: 'design-trends',
          title: 'Design Trends',
          description: 'Stay current with the latest crafting trends',
          image: '📈',
          type: 'trends',
          trendCount: 25
        },
        {
          id: 'gift-ideas',
          title: 'Gift Ideas',
          description: 'Handmade gifts for every occasion',
          image: '🎁',
          type: 'gifts',
          occasionCount: 12
        }
      ]
    }
  };

  const handleSectionClick = (sectionId) => {
    setActiveSection(sectionId);
    trackUserBehavior({
      type: 'content_section_click',
      section: sectionId,
      page: window.location.pathname
    });
  };

  const handleItemClick = (itemId, itemTitle) => {
    trackUserBehavior({
      type: 'content_item_click',
      item: itemId,
      title: itemTitle,
      section: activeSection,
      page: window.location.pathname
    });
  };

  const toggleExpanded = (itemId) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(itemId)) {
      newExpanded.delete(itemId);
    } else {
      newExpanded.add(itemId);
    }
    setExpandedItems(newExpanded);
  };

  const getEngagementIndicator = (engagement) => {
    const indicators = {
      high: { icon: '🔥', color: '#ff6b6b' },
      medium: { icon: '⭐', color: '#feca57' },
      low: { icon: '💡', color: '#48dbfb' }
    };
    return indicators[engagement] || indicators.medium;
  };

  const getDifficultyColor = (difficulty) => {
    const colors = {
      beginner: '#51cf66',
      intermediate: '#ffd43b',
      advanced: '#ff6b6b'
    };
    return colors[difficulty] || colors.beginner;
  };

  return (
    <div className="content-hierarchy">
      {/* Navigation Tabs */}
      <div className="content-navigation">
        {Object.entries(contentStructure).map(([sectionId, section]) => (
          <button
            key={sectionId}
            className={`nav-tab ${activeSection === sectionId ? 'active' : ''}`}
            onClick={() => handleSectionClick(sectionId)}
            data-track={`content-nav-${sectionId}`}
          >
            <span className="tab-icon">{section.icon}</span>
            <span className="tab-title">{section.title}</span>
            {section.priority === 'high' && <span className="priority-badge">🔥</span>}
          </button>
        ))}
      </div>

      {/* Content Section */}
      <div className="content-section">
        <div className="section-header">
          <h2>{contentStructure[activeSection].title}</h2>
          <p className="section-description">
            {activeSection === 'featured' && 'Handpicked content to inspire your next project'}
            {activeSection === 'categories' && 'Explore projects by craft type'}
            {activeSection === 'skillLevel' && 'Find projects that match your experience level'}
            {activeSection === 'inspiration' && 'Get inspired with design ideas and trends'}
          </p>
        </div>

        <div className="content-grid">
          {contentStructure[activeSection].items.map((item) => (
            <div 
              key={item.id} 
              className={`content-card ${expandedItems.has(item.id) ? 'expanded' : ''}`}
              data-track={`content-card-${item.id}`}
            >
              <div className="card-header">
                <div className="card-image">{item.image}</div>
                <div className="card-info">
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-description">{item.description}</p>
                  
                  {/* Engagement Indicators */}
                  {item.engagement && (
                    <div className="engagement-indicator">
                      <span 
                        className="engagement-icon"
                        style={{ color: getEngagementIndicator(item.engagement).color }}
                      >
                        {getEngagementIndicator(item.engagement).icon}
                      </span>
                      <span className="engagement-text">
                        {item.engagement === 'high' ? 'Very Popular' : 
                         item.engagement === 'medium' ? 'Popular' : 'Trending'}
                      </span>
                    </div>
                  )}

                  {/* Difficulty Badge */}
                  {item.difficulty && (
                    <div className="difficulty-badge" style={{ backgroundColor: getDifficultyColor(item.difficulty) }}>
                      {item.difficulty}
                    </div>
                  )}
                </div>
              </div>

              {/* Expandable Content */}
              <div className="card-details">
                {item.timeEstimate && (
                  <div className="detail-item">
                    <span className="detail-icon">⏱️</span>
                    <span className="detail-text">{item.timeEstimate}</span>
                  </div>
                )}

                {item.materials && (
                  <div className="detail-item">
                    <span className="detail-icon">📦</span>
                    <span className="detail-text">Materials: {item.materials.join(', ')}</span>
                  </div>
                )}

                {item.subcategories && (
                  <div className="detail-item">
                    <span className="detail-icon">📂</span>
                    <span className="detail-text">
                      Categories: {item.subcategories.join(', ')}
                    </span>
                  </div>
                )}

                {item.features && (
                  <div className="detail-item">
                    <span className="detail-icon">✨</span>
                    <span className="detail-text">
                      Features: {item.features.join(', ')}
                    </span>
                  </div>
                )}

                {item.itemCount && (
                  <div className="detail-item">
                    <span className="detail-icon">📊</span>
                    <span className="detail-text">{item.itemCount} items available</span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="card-actions">
                <button
                  className="expand-button"
                  onClick={() => toggleExpanded(item.id)}
                  data-track={`expand-${item.id}`}
                >
                  {expandedItems.has(item.id) ? 'Show Less' : 'Show More'}
                </button>
                
                <Link
                  to={`/${activeSection}/${item.id}`}
                  className="explore-button"
                  onClick={() => handleItemClick(item.id, item.title)}
                  data-track={`explore-${item.id}`}
                >
                  Explore
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <div className="action-card">
          <h3>🎯 Not sure where to start?</h3>
          <p>Take our quick quiz to find the perfect project for your skill level and interests.</p>
          <button className="quiz-button" data-track="start-quiz">
            Start Project Quiz
          </button>
        </div>

        <div className="action-card">
          <h3>📧 Stay Inspired</h3>
          <p>Get weekly project ideas and crafting tips delivered to your inbox.</p>
          <div className="newsletter-signup">
            <input type="email" placeholder="Enter your email" />
            <button data-track="newsletter-signup">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  userData: state.user?.data
});

const mapDispatchToProps = {
  trackUserBehavior
};

export default connect(mapStateToProps, mapDispatchToProps)(ContentHierarchy);