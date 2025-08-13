import React from 'react'
import PropTypes from 'prop-types'
import styled from 'styled-jsx/css'

const ResponsiveLayout = ({ children, className = '' }) => {
  return (
    <div className={`responsive-layout ${className}`}>
      {children}
      <style jsx>{`
        .responsive-layout {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1rem;
        }

        @media (min-width: 768px) {
          .responsive-layout {
            padding: 0 2rem;
          }
        }

        @media (min-width: 1024px) {
          .responsive-layout {
            padding: 0 3rem;
          }
        }
      `}</style>
    </div>
  )
}

ResponsiveLayout.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string
}

export default ResponsiveLayout