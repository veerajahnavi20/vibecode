// Imports
import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'
import { connect } from 'react-redux'
import { Helmet } from 'react-helmet'
import { Link } from 'react-router-dom'

// UI Imports
import { Grid, GridCell } from '../../ui/grid'
import { H1, H4 } from '../../ui/typography'
import Button from '../../ui/button'
import { white } from '../../ui/common/colors'
import { textLevel1 } from '../../ui/common/shadows'

// App Imports
import { APP_URL } from '../../setup/config/env'
import crateRoutes from '../../setup/routes/crate'
import userRoutes from '../../setup/routes/user'
import Onboarding from './Onboarding'

// Component
const Home = (props) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Add fade-in animation
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  const handleImageLoad = () => {
    setImageLoaded(true)
  }

  return (
    <div>
      {/* Home */}
      <Grid alignCenter={true} style={{
        backgroundImage: `url('${ APP_URL }/images/cover.jpg')`,
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center top',
        height: 'calc(100vh - 5em)',
        textAlign: 'center',
        color: white,
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Loading overlay */}
        {!imageLoaded && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1
          }}>
            <div style={{ color: white, fontSize: '1.2em' }}>Loading...</div>
          </div>
        )}

        {/* Preload image */}
        <img 
          src={`${ APP_URL }/images/cover.jpg`} 
          alt="" 
          style={{ display: 'none' }}
          onLoad={handleImageLoad}
        />

        {/* SEO */}
        <Helmet>
          <title>Monthly supply of clothes and accessories for Men and Women - Crate</title>
          <meta name="description" content="Get your monthly subscription of trendy clothes and accessories. Personalized fashion delivered to your door." />
          <meta name="keywords" content="clothing subscription, fashion, trendy clothes, accessories, monthly delivery" />
        </Helmet>

        {/* Content */}
        <GridCell style={{
          opacity: isVisible ? 1 : 0,
          transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.8s ease',
          zIndex: 2,
          position: 'relative'
        }}>
          <H1 font="secondary" style={{ 
            textShadow: textLevel1,
            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
            marginBottom: '0.5em'
          }}>
            Crate
          </H1>

          <H4 style={{ 
            textShadow: textLevel1, 
            marginTop: '0.5em',
            fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
            maxWidth: '600px',
            margin: '0 auto',
            lineHeight: 1.4
          }}>
            Your monthly subscription of trendy clothes and accessories
          </H4>

          {/* Call to action */}
          <div style={{ marginTop: '2em' }}>
            {
              props.user.isAuthenticated
                ? <Link to={crateRoutes.list.path}>
                    <Button 
                      theme="secondary" 
                      style={{ 
                        marginTop: '1em',
                        fontSize: '1.1em',
                        padding: '1em 2em',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.05)'
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)'
                      }}
                    >
                      Get Subscription
                    </Button>
                  </Link>
                : <Link to={userRoutes.signup.path}>
                    <Button 
                      theme="secondary" 
                      style={{ 
                        marginTop: '1em',
                        fontSize: '1.1em',
                        padding: '1em 2em',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.transform = 'scale(1.05)'
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.transform = 'scale(1)'
                      }}
                    >
                      Get Started
                    </Button>
                  </Link>
            }
          </div>

          {/* Quick navigation hints */}
          <div style={{ 
            marginTop: '3em',
            fontSize: '0.9em',
            opacity: 0.8
          }}>
            <p>Explore our collections:</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2em', marginTop: '0.5em' }}>
              <Link to="/men" style={{ color: white, textDecoration: 'underline' }}>Men</Link>
              <Link to="/women" style={{ color: white, textDecoration: 'underline' }}>Women</Link>
            </div>
          </div>
        </GridCell>
      </Grid>

      {/* Onboarding */}
      <Onboarding/>
    </div>
  )
}

// Component Properties
Home.propTypes = {
  user: PropTypes.object.isRequired
}

// Component State
function homeState(state) {
  return {
    user: state.user
  }
}

export default connect(homeState, {})(Home)
