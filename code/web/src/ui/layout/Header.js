import React, { useState } from 'react'
import PropTypes from 'prop-types'

const Header = ({ title = 'Responsive Website', className = '' }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <header className={`header ${className}`}>
      <div className="header-container">
        <div className="logo">
          <h1>{title}</h1>
        </div>
        
        <nav className={`nav ${isMobileMenuOpen ? 'nav--open' : ''}`}>
          <ul className="nav-list">
            <li><a href="#home" className="nav-link">Home</a></li>
            <li><a href="#about" className="nav-link">About</a></li>
            <li><a href="#services" className="nav-link">Services</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>
        </nav>

        <button 
          className={`mobile-menu-toggle ${isMobileMenuOpen ? 'mobile-menu-toggle--open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <style jsx>{`
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 1rem 0;
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        .logo h1 {
          margin: 0;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .nav {
          display: flex;
          align-items: center;
        }

        .nav-list {
          display: flex;
          list-style: none;
          margin: 0;
          padding: 0;
          gap: 2rem;
        }

        .nav-link {
          color: white;
          text-decoration: none;
          font-weight: 500;
          transition: opacity 0.3s ease;
          padding: 0.5rem 1rem;
          border-radius: 4px;
        }

        .nav-link:hover {
          opacity: 0.8;
          background: rgba(255, 255, 255, 0.1);
        }

        .mobile-menu-toggle {
          display: none;
          flex-direction: column;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          gap: 4px;
        }

        .mobile-menu-toggle span {
          width: 25px;
          height: 3px;
          background: white;
          transition: all 0.3s ease;
          border-radius: 2px;
        }

        .mobile-menu-toggle--open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .mobile-menu-toggle--open span:nth-child(2) {
          opacity: 0;
        }

        .mobile-menu-toggle--open span:nth-child(3) {
          transform: rotate(-45deg) translate(7px, -6px);
        }

        @media (max-width: 768px) {
          .nav {
            position: fixed;
            top: 100%;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            transform: translateY(-100%);
            transition: transform 0.3s ease;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
          }

          .nav--open {
            transform: translateY(0);
          }

          .nav-list {
            flex-direction: column;
            padding: 2rem 1rem;
            gap: 1rem;
          }

          .nav-link {
            display: block;
            padding: 1rem;
            text-align: center;
            border-radius: 8px;
          }

          .mobile-menu-toggle {
            display: flex;
          }

          .logo h1 {
            font-size: 1.25rem;
          }
        }

        @media (min-width: 769px) {
          .nav {
            position: static;
            transform: none;
          }
        }
      `}</style>
    </header>
  )
}

Header.propTypes = {
  title: PropTypes.string,
  className: PropTypes.string
}

export default Header