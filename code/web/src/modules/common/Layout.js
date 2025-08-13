// Imports
import React, { PureComponent } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'

// UI Imports
import Icon from '../../ui/icon/Icon'
import { white, black } from '../../ui/common/colors'
import { level2 } from '../../ui/common/shadows'
import { PerformanceMonitor } from '../../ui/performance'

// App Imports
import { renderIf } from '../../setup/helpers'
import { messageHide } from './api/actions'
import Header from './header/Header'

class Layout extends PureComponent {

  handlePerformanceMetrics = (metrics) => {
    // Log performance metrics for monitoring
    if (process.env.NODE_ENV === 'development') {
      console.log('Performance Metrics:', metrics)
    }
    
    // TODO: Send metrics to analytics service
    // analytics.track('performance', metrics)
  }

  render() {
    const { children } = this.props

    return (
      <div>
        {/* Performance Monitor */}
        <PerformanceMonitor onMetrics={this.handlePerformanceMetrics} />

        {/* Skip to main content link for accessibility */}
        <a 
          href="#main-content" 
          style={{
            position: 'absolute',
            left: '-9999px',
            top: '0',
            zIndex: 9999,
            padding: '1em',
            backgroundColor: black,
            color: white,
            textDecoration: 'none'
          }}
          onFocus={(e) => {
            e.target.style.left = '0'
          }}
          onBlur={(e) => {
            e.target.style.left = '-9999px'
          }}
        >
          Skip to main content
        </a>

        {/* Header */}
        <Header/>

        {/* Page Content */}
        <main id="main-content" style={{ marginTop: '5em' }}>
          {children}
        </main>

        {/* Messages */}
        {renderIf(this.props.common.message.open, () => (
          <div 
            role="alert"
            aria-live="polite"
            style={{
              boxShadow: level2,
              position: 'fixed',
              right: '2em',
              bottom: '2em',
              backgroundColor: black,
              color: white,
              borderRadius: '3em',
              maxWidth: '30em',
              zIndex: 1001,
              animation: 'slideIn 0.3s ease'
            }}
          >
            <span style={{
              float: 'left',
              padding: '1em 0em 1em 2em',
              marginRight: '4em'
            }}>{this.props.common.message.text}</span>

            <button
              onClick={this.props.messageHide}
              style={{
                position: 'absolute',
                padding: '1em',
                cursor: 'pointer',
                right: '0.5em',
                top: 0,
                background: 'none',
                border: 'none',
                color: white,
                fontSize: '1.2em'
              }}
              aria-label="Close message"
            >
              <Icon>close</Icon>
            </button>
          </div>
        ))}

        {/* Global styles for better UX */}
        <style jsx global>{`
          /* Smooth scrolling */
          html {
            scroll-behavior: smooth;
          }
          
          /* Focus styles for better accessibility */
          *:focus {
            outline: 2px solid #007bff;
            outline-offset: 2px;
          }
          
          /* Button focus styles */
          button:focus,
          a:focus {
            outline: 2px solid #007bff;
            outline-offset: 2px;
          }
          
          /* Message animation */
          @keyframes slideIn {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          
          /* Responsive improvements */
          @media (max-width: 768px) {
            main {
              margin-top: 4em;
            }
          }
          
          /* Better touch targets on mobile */
          @media (max-width: 768px) {
            button, a {
              min-height: 44px;
              min-width: 44px;
            }
          }
        `}</style>
      </div>
    )
  }
}

// Component Properties
Layout.propTypes = {
  common: PropTypes.object.isRequired,
  messageHide: PropTypes.func.isRequired
}

// Component State
function commonState(state) {
  return {
    common: state.common
  }
}

export default connect(commonState, { messageHide })(Layout)
