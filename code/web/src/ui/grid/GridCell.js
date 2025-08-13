// Imports
import React from 'react'
import PropTypes from 'prop-types'

// Component
const GridCell = (props) => {
  const {
    children,
    alignTop,
    alignBottom,
    alignCenter,
    justifyRight,
    justifyCenter,
    gutter,
    small,
    medium,
    large,
    ...others
  } = props

  return (
    <div {...others}>
      {children}

      {/* language=CSS */}
      <style jsx>{`
        div {
          flex: 1;
          ${ alignTop ? 'align-self: flex-start;' : '' }
          ${ alignBottom ? 'align-self: flex-end;' : '' }
          ${ alignCenter ? 'align-self: center;' : '' }
          ${ justifyRight ? 'justify-content: flex-end;' : '' }
          ${ justifyCenter ? 'justify-content: center;' : '' }
          ${ gutter ? 'padding-left: 1em;' : 'padding-left: 0;' }
          
          /* Responsive breakpoints */
          ${ small ? `flex-basis: ${small};` : '' }
          ${ medium ? `flex-basis: ${medium};` : '' }
          ${ large ? `flex-basis: ${large};` : '' }
        }
        
        /* Mobile-first responsive design */
        @media (max-width: 768px) {
          div {
            flex-basis: 100% !important;
            margin-bottom: 1em;
          }
        }
        
        @media (min-width: 769px) and (max-width: 1024px) {
          div {
            ${ medium ? `flex-basis: ${medium} !important;` : 'flex-basis: 50% !important;' }
          }
        }
        
        @media (min-width: 1025px) {
          div {
            ${ large ? `flex-basis: ${large} !important;` : '' }
          }
        }
      `}</style>
    </div>
  )
}

// Component Properties
GridCell.propTypes = {
  alignTop: PropTypes.bool,
  alignBottom: PropTypes.bool,
  alignCenter: PropTypes.bool,
  justifyRight: PropTypes.bool,
  justifyCenter: PropTypes.bool,
  gutter: PropTypes.bool,
  small: PropTypes.string,
  medium: PropTypes.string,
  large: PropTypes.string
}
GridCell.defaultProps = {
  alignTop: false,
  alignBottom: false,
  alignCenter: false,
  justifyRight: false,
  justifyCenter: false,
  gutter: false
}

export default GridCell