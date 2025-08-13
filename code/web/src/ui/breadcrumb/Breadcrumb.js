// Imports
import React from 'react'
import PropTypes from 'prop-types'
import { Link, withRouter } from 'react-router-dom'

// UI Imports
import Icon from '../icon/Icon'
import { grey, grey2 } from '../common/colors'

// Component
const Breadcrumb = (props) => {
  const { items, style } = props

  if (!items || items.length === 0) {
    return null
  }

  return (
    <nav 
      aria-label="Breadcrumb"
      style={{
        padding: '1em 0',
        fontSize: '0.9em',
        color: grey,
        ...style
      }}
    >
      <ol style={{
        listStyle: 'none',
        padding: 0,
        margin: 0,
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        {items.map((item, index) => (
          <li key={index} style={{ display: 'flex', alignItems: 'center' }}>
            {index > 0 && (
              <Icon style={{ 
                margin: '0 0.5em',
                fontSize: '0.8em',
                color: grey2
              }}>
                chevron_right
              </Icon>
            )}
            
            {index === items.length - 1 ? (
              // Current page
              <span 
                aria-current="page"
                style={{ 
                  color: grey2,
                  fontWeight: 'bold'
                }}
              >
                {item.label}
              </span>
            ) : (
              // Link to previous page
              <Link
                to={item.path}
                style={{
                  color: grey,
                  textDecoration: 'none',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = grey2
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = grey
                }}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

// Component Properties
Breadcrumb.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      path: PropTypes.string.isRequired
    })
  ).isRequired,
  style: PropTypes.object
}

export default withRouter(Breadcrumb)