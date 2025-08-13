import React, { useState } from 'react';
import Navigation from './components/Navigation';
import CTAExample from './pages/CTAExample';
import LongFormExample from './pages/LongFormExample';
import EcommerceExample from './pages/EcommerceExample';
import ContactExample from './pages/ContactExample';
import PortfolioExample from './pages/PortfolioExample';

const App = () => {
  const [currentLayout, setCurrentLayout] = useState('cta');

  const renderLayout = () => {
    switch (currentLayout) {
      case 'cta':
        return <CTAExample />;
      case 'longform':
        return <LongFormExample />;
      case 'ecommerce':
        return <EcommerceExample />;
      case 'contact':
        return <ContactExample />;
      case 'portfolio':
        return <PortfolioExample />;
      default:
        return <CTAExample />;
    }
  };

  return (
    <div className="app">
      <style jsx>{`
        .app {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        .main-content {
          padding-top: 80px; /* Account for fixed navigation */
        }
      `}</style>

      <Navigation onLayoutChange={setCurrentLayout} />
      
      <div className="main-content">
        {renderLayout()}
      </div>
    </div>
  );
};

export default App;