// Imports
import React from 'react'
import PropTypes from 'prop-types'
import { Link, withRouter } from 'react-router-dom'

// UI Imports
import { white } from '../../../ui/common/colors'
import { primary, secondary } from '../../../ui/common/gradients'
import { level1 } from '../../../ui/common/shadows'

// Component
const MenuItem = (props) => {
  const { children, to, type, active, style, section, 'aria-label': ariaLabel } = props

  const isActiveRoute = () => {
    const currentSection = props.location.pathname.split('/')[1]

    return (currentSection === to.split('/')[1] && currentSection === section)
      || props.location.pathname === to
      || active
  }

  const isActive = isActiveRoute()

  return (
    <Link
      to={to}
      aria-label={ariaLabel || children}
      aria-current={isActive ? 'page' : undefined}
      style={
        Object.assign({
          padding: '0.6em 1em',
          textTransform: 'uppercase',
          color: white,
          textDecoration: 'none',
          display: 'inline-block',
          transition: 'all 0.2s ease',
          borderRadius: '1.4em',
          outline: 'none'
        }, isActive ? {
          backgroundImage: (type === 'secondary' ? secondary : primary),
          boxShadow: level1
        } : style)
      }
      onFocus={(e) => {
        if (!isActive) {
          e.target.style.backgroundImage = (type === 'secondary' ? secondary : primary)
          e.target.style.boxShadow = level1
        }
      }}
      onBlur={(e) => {
        if (!isActive) {
          e.target.style.backgroundImage = 'none'
          e.target.style.boxShadow = 'none'
        }
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.target.style.backgroundImage = (type === 'secondary' ? secondary : primary)
          e.target.style.boxShadow = level1
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.target.style.backgroundImage = 'none'
          e.target.style.boxShadow = 'none'
        }
      }}
    >
      {children}
    </Link>
  )
}

// Component Properties
MenuItem.propTypes = {
  to: PropTypes.string.isRequired,
  type: PropTypes.string,
  active: PropTypes.bool,
  style: PropTypes.object,
  'aria-label': PropTypes.string
}
MenuItem.defaultProps = {
  type: 'secondary',
  active: false,
  style: {}
}

export default withRouter(MenuItem)