// Imports
import React, { useState } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { withRouter } from 'react-router-dom'

// UI Imports
import { Grid, GridCell } from '../../../ui/grid'
import { primary as primaryGradient } from '../../../ui/common/gradients'
import { level1 } from '../../../ui/common/shadows'
import Icon from '../../../ui/icon/Icon'
import { SearchBar } from '../../../ui/search'

// App Imports
import home from '../../../setup/routes/home'
import user from '../../../setup/routes/user'
import crate from '../../../setup/routes/crate'
import admin from '../../../setup/routes/admin'
import Logo from './Logo'
import Menu from './Menu'
import MenuItem from './MenuItem'

// Component
const Header = (props) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const handleSearch = (query) => {
    setSearchQuery(query)
    // TODO: Implement search functionality
    console.log('Searching for:', query)
  }

  return (
    <header style={{
      backgroundImage: primaryGradient,
      boxShadow: level1,
      padding: '0 2em',
      height: '5em',
      position: 'fixed',
      left: 0,
      right: 0,
      top: 0,
      zIndex: 1000
    }}>
      <Grid alignCenter={true} style={{ marginTop: '1.5em' }}>
        <GridCell>
          {/* Logo */}
          <Logo style={{ float: 'left' }}/>

          {/* Desktop Left menu */}
          <Menu style={{ float: 'left', marginTop: '0.5em', marginLeft: '2em' }} className="desktop-menu">
            <MenuItem to={home.men.path}>Men</MenuItem>
            <MenuItem to={home.women.path}>Women</MenuItem>
            <MenuItem to={home.howItWorks.path}>How It Works</MenuItem>
            <MenuItem to={home.whatsNew.path}>What's New</MenuItem>
          </Menu>

          {/* Search Bar - Desktop */}
          <div className="desktop-menu" style={{ 
            float: 'left', 
            marginTop: '0.5em', 
            marginLeft: '2em',
            width: '300px'
          }}>
            <SearchBar 
              placeholder="Search products..."
              onSearch={handleSearch}
              style={{ width: '100%' }}
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'white',
              fontSize: '1.5em',
              cursor: 'pointer',
              float: 'right',
              marginTop: '0.5em'
            }}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            <Icon>{mobileMenuOpen ? 'close' : 'menu'}</Icon>
          </button>
        </GridCell>

        {/* Desktop Right menu */}
        <GridCell style={{ textAlign: 'right' }} className="desktop-menu">
          {
            props.user.isAuthenticated
              ?
              <Menu>
                { props.user.details.role === 'ADMIN' && <MenuItem to={admin.dashboard.path} section="admin">Admin</MenuItem> }
                <MenuItem to={crate.list.path}>Crates</MenuItem>
                <MenuItem to={user.subscriptions.path}>Subscriptions</MenuItem>
                <MenuItem to={user.profile.path}>Profile</MenuItem>
              </Menu>
              :
              <Menu>
                <MenuItem to={user.login.path}>Login</MenuItem>
                <MenuItem to={user.signup.path}>Signup</MenuItem>
              </Menu>
          }
        </GridCell>
      </Grid>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          top: '5em',
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: primaryGradient,
          zIndex: 999,
          padding: '2em'
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1em' }}>
            {/* Mobile Search */}
            <div style={{ marginBottom: '1em' }}>
              <SearchBar 
                placeholder="Search products..."
                onSearch={handleSearch}
                style={{ width: '100%' }}
              />
            </div>
            
            {/* Mobile Navigation Links */}
            <MenuItem to={home.men.path} style={{ fontSize: '1.2em', padding: '1em 0' }}>Men</MenuItem>
            <MenuItem to={home.women.path} style={{ fontSize: '1.2em', padding: '1em 0' }}>Women</MenuItem>
            <MenuItem to={home.howItWorks.path} style={{ fontSize: '1.2em', padding: '1em 0' }}>How It Works</MenuItem>
            <MenuItem to={home.whatsNew.path} style={{ fontSize: '1.2em', padding: '1em 0' }}>What's New</MenuItem>
            
            <hr style={{ border: '1px solid rgba(255,255,255,0.3)', margin: '1em 0' }} />
            
            {props.user.isAuthenticated ? (
              <>
                {props.user.details.role === 'ADMIN' && (
                  <MenuItem to={admin.dashboard.path} section="admin" style={{ fontSize: '1.2em', padding: '1em 0' }}>Admin</MenuItem>
                )}
                <MenuItem to={crate.list.path} style={{ fontSize: '1.2em', padding: '1em 0' }}>Crates</MenuItem>
                <MenuItem to={user.subscriptions.path} style={{ fontSize: '1.2em', padding: '1em 0' }}>Subscriptions</MenuItem>
                <MenuItem to={user.profile.path} style={{ fontSize: '1.2em', padding: '1em 0' }}>Profile</MenuItem>
              </>
            ) : (
              <>
                <MenuItem to={user.login.path} style={{ fontSize: '1.2em', padding: '1em 0' }}>Login</MenuItem>
                <MenuItem to={user.signup.path} style={{ fontSize: '1.2em', padding: '1em 0' }}>Signup</MenuItem>
              </>
            )}
          </div>
        </div>
      )}

      {/* Responsive CSS */}
      <style jsx>{`
        @media (max-width: 768px) {
          .desktop-menu {
            display: none !important;
          }
          
          button[aria-label="Toggle mobile menu"] {
            display: block !important;
          }
        }
        
        @media (min-width: 769px) {
          button[aria-label="Toggle mobile menu"] {
            display: none !important;
          }
        }
      `}</style>
    </header>
  )
}

// Component Properties
Header.propTypes = {
  user: PropTypes.object.isRequired
}

// Component State
function headerState(state) {
  return {
    user: state.user
  }
}

export default withRouter(connect(headerState, {})(Header))
