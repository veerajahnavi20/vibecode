import React from 'react'
import ResponsiveLayout from './ui/layout/ResponsiveLayout'
import Header from './ui/layout/Header'
import Footer from './ui/layout/Footer'
import HeroSection from './ui/sections/HeroSection'
import FeaturesSection from './ui/sections/FeaturesSection'
import DemoSection from './ui/sections/DemoSection'
import ContactSection from './ui/sections/ContactSection'

const App = () => {
  return (
    <div className="app">
      <Header title="Responsive Website" />
      
      <ResponsiveLayout>
        <main className="main-content">
          <HeroSection />
          <FeaturesSection />
          <DemoSection />
          <ContactSection />
        </main>
      </ResponsiveLayout>
      
      <Footer />

      <style jsx>{`
        .app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .main-content {
          flex: 1;
        }

        /* Global styles */
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          padding: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
            'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
            sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
          line-height: 1.6;
          color: #333;
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Focus styles for accessibility */
        a:focus,
        button:focus,
        input:focus,
        textarea:focus {
          outline: 2px solid #667eea;
          outline-offset: 2px;
        }

        /* Remove default button styles */
        button {
          font-family: inherit;
        }

        /* Responsive images */
        img {
          max-width: 100%;
          height: auto;
        }
      `}</style>
    </div>
  )
}

export default App