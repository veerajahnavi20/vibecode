import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { connect } from 'react-redux';
import { trackUserBehavior } from '../../modules/analytics/analyticsActions';

const CraftStoreNavigation = ({ userData, trackUserBehavior }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMegaMenu, setShowMegaMenu] = useState(null);
  const location = useLocation();

  const navigationItems = [
    {
      id: 'supplies',
      label: 'Craft Supplies',
      icon: '🎨',
      megaMenu: true,
      categories: [
        {
          title: 'Paper & Cardstock',
          items: ['Scrapbook Paper', 'Cardstock', 'Origami Paper', 'Tissue Paper']
        },
        {
          title: 'Adhesives & Glue',
          items: ['Glue Sticks', 'Hot Glue', 'Mod Podge', 'Double-Sided Tape']
        },
        {
          title: 'Tools & Equipment',
          items: ['Scissors', 'Cutting Mats', 'Paper Trimmers', 'Heat Guns']
        },
        {
          title: 'Embellishments',
          items: ['Stickers', 'Ribbons', 'Buttons', 'Sequins']
        }
      ]
    },
    {
      id: 'yarn',
      label: 'Yarn & Knitting',
      icon: '🧶',
      megaMenu: true,
      categories: [
        {
          title: 'Yarn Types',
          items: ['Acrylic Yarn', 'Wool Yarn', 'Cotton Yarn', 'Blend Yarns']
        },
        {
          title: 'Knitting Tools',
          items: ['Knitting Needles', 'Crochet Hooks', 'Stitch Markers', 'Row Counters']
        },
        {
          title: 'Patterns',
          items: ['Scarf Patterns', 'Hat Patterns', 'Blanket Patterns', 'Sweater Patterns']
        }
      ]
    },
    {
      id: 'fabric',
      label: 'Fabric & Sewing',
      icon: '🧵',
      megaMenu: true,
      categories: [
        {
          title: 'Fabric Types',
          items: ['Cotton Fabric', 'Fleece', 'Felt', 'Denim']
        },
        {
          title: 'Sewing Supplies',
          items: ['Thread', 'Needles', 'Pins', 'Measuring Tape']
        },
        {
          title: 'Patterns',
          items: ['Quilt Patterns', 'Clothing Patterns', 'Home Decor', 'Accessories']
        }
      ]
    },
    {
      id: 'paint',
      label: 'Paint & Art',
      icon: '🎭',
      megaMenu: true,
      categories: [
        {
          title: 'Paint Types',
          items: ['Acrylic Paint', 'Watercolor', 'Oil Paint', 'Spray Paint']
        },
        {
          title: 'Brushes & Tools',
          items: ['Paint Brushes', 'Palettes', 'Canvas', 'Easels']
        },
        {
          title: 'Art Supplies',
          items: ['Sketchbooks', 'Pencils', 'Markers', 'Pastels']
        }
      ]
    },
    {
      id: 'projects',
      label: 'Project Ideas',
      icon: '💡',
      url: '/projects',
      featured: [
        'Seasonal Crafts',
        'Home Decor',
        'Gift Ideas',
        'Kids Crafts'
      ]
    },
    {
      id: 'tutorials',
      label: 'Tutorials',
      icon: '📚',
      url: '/tutorials',
      featured: [
        'Beginner Guides',
        'Video Tutorials',
        'Step-by-Step',
        'Tips & Tricks'
      ]
    }
  ];

  const handleNavigationClick = (itemId, itemLabel) => {
    trackUserBehavior({
      type: 'navigation_click',
      element: itemId,
      label: itemLabel,
      page: location.pathname
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      trackUserBehavior({
        type: 'search',
        query: searchQuery,
        page: location.pathname
      });
      // Navigate to search results
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  const quickActions = [
    { label: 'New Arrivals', icon: '🆕', url: '/new-arrivals' },
    { label: 'Clearance', icon: '💰', url: '/clearance' },
    { label: 'Gift Cards', icon: '🎁', url: '/gift-cards' },
    { label: 'Rewards', icon: '⭐', url: '/rewards' }
  ];

  return (
    <nav className="craft-store-navigation" data-track="main-navigation">
      <div className="nav-container">
        {/* Top Bar */}
        <div className="nav-top-bar">
          <div className="nav-top-left">
            <span className="nav-announcement">
              🎉 Free shipping on orders over $50! 
            </span>
          </div>
          <div className="nav-top-right">
            <Link to="/store-locator" className="nav-link">
              📍 Find Store
            </Link>
            <Link to="/help" className="nav-link">
              ❓ Help
            </Link>
            {userData ? (
              <div className="user-menu">
                <span>👤 {userData.name}</span>
                <Link to="/account">My Account</Link>
                <Link to="/orders">Orders</Link>
                <Link to="/wishlist">Wishlist</Link>
              </div>
            ) : (
              <Link to="/login" className="nav-link">
                🔐 Sign In
              </Link>
            )}
          </div>
        </div>

        {/* Main Navigation */}
        <div className="nav-main">
          <div className="nav-brand">
            <Link to="/" onClick={() => handleNavigationClick('logo', 'Home')}>
              <span className="brand-icon">🏪</span>
              <span className="brand-name">Craft Haven</span>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="nav-search">
            <form onSubmit={handleSearch} className="search-form">
              <input
                type="text"
                placeholder="Search for supplies, patterns, tutorials..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
                data-track="search-input"
              />
              <button type="submit" className="search-button" data-track="search-button">
                🔍
              </button>
            </form>
          </div>

          {/* Quick Actions */}
          <div className="nav-actions">
            <Link to="/wishlist" className="action-link" data-track="wishlist">
              ❤️
            </Link>
            <Link to="/cart" className="action-link cart-link" data-track="cart">
              🛒
              <span className="cart-count">0</span>
            </Link>
            <button 
              className="mobile-menu-toggle"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-track="mobile-menu"
            >
              ☰
            </button>
          </div>
        </div>

        {/* Category Navigation */}
        <div className={`nav-categories ${isMenuOpen ? 'open' : ''}`}>
          <ul className="category-list">
            {navigationItems.map((item) => (
              <li 
                key={item.id}
                className="category-item"
                onMouseEnter={() => item.megaMenu && setShowMegaMenu(item.id)}
                onMouseLeave={() => setShowMegaMenu(null)}
              >
                <Link 
                  to={item.url || `#${item.id}`}
                  className="category-link"
                  onClick={() => handleNavigationClick(item.id, item.label)}
                  data-track={`nav-${item.id}`}
                >
                  <span className="category-icon">{item.icon}</span>
                  <span className="category-label">{item.label}</span>
                </Link>

                {/* Mega Menu */}
                {item.megaMenu && showMegaMenu === item.id && (
                  <div className="mega-menu">
                    <div className="mega-menu-content">
                      <div className="mega-menu-categories">
                        {item.categories.map((category, index) => (
                          <div key={index} className="mega-menu-category">
                            <h3 className="mega-menu-title">{category.title}</h3>
                            <ul className="mega-menu-items">
                              {category.items.map((subItem, subIndex) => (
                                <li key={subIndex}>
                                  <Link 
                                    to={`/category/${item.id}/${subItem.toLowerCase().replace(/\s+/g, '-')}`}
                                    onClick={() => handleNavigationClick(`${item.id}-${subItem}`, subItem)}
                                    data-track={`mega-${item.id}-${subItem}`}
                                  >
                                    {subItem}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                      
                      {item.featured && (
                        <div className="mega-menu-featured">
                          <h3>Featured</h3>
                          <ul>
                            {item.featured.map((feature, index) => (
                              <li key={index}>
                                <Link 
                                  to={`/featured/${feature.toLowerCase().replace(/\s+/g, '-')}`}
                                  onClick={() => handleNavigationClick(`featured-${feature}`, feature)}
                                >
                                  {feature}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Quick Actions Bar */}
          <div className="quick-actions">
            {quickActions.map((action, index) => (
              <Link 
                key={index}
                to={action.url}
                className="quick-action-link"
                onClick={() => handleNavigationClick(`quick-${action.label}`, action.label)}
                data-track={`quick-${action.label}`}
              >
                <span className="quick-action-icon">{action.icon}</span>
                <span className="quick-action-label">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setIsMenuOpen(false)}>
          <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <h3>Menu</h3>
              <button onClick={() => setIsMenuOpen(false)}>✕</button>
            </div>
            <div className="mobile-menu-items">
              {navigationItems.map((item) => (
                <div key={item.id} className="mobile-menu-item">
                  <Link 
                    to={item.url || `#${item.id}`}
                    onClick={() => {
                      handleNavigationClick(`mobile-${item.id}`, item.label);
                      setIsMenuOpen(false);
                    }}
                  >
                    <span className="mobile-item-icon">{item.icon}</span>
                    <span className="mobile-item-label">{item.label}</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

const mapStateToProps = (state) => ({
  userData: state.user?.data
});

const mapDispatchToProps = {
  trackUserBehavior
};

export default connect(mapStateToProps, mapDispatchToProps)(CraftStoreNavigation);