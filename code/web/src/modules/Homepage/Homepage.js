import React, { useState, useEffect } from 'react';
import styled from 'styled-jsx/style';
import HeroSection from './components/HeroSection';
import FeaturedProducts from './components/FeaturedProducts';
import CategoryShowcase from './components/CategoryShowcase';
import Testimonials from './components/Testimonials';
import NewsletterSignup from './components/NewsletterSignup';
import Footer from './components/Footer';

const HomepageContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
`;

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const Homepage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Simulate loading time for smooth animations
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <HomepageContainer>
      <style jsx>{`
        .homepage {
          opacity: ${isLoaded ? 1 : 0};
          transition: opacity 0.6s ease-in-out;
        }
      `}</style>
      
      <div className="homepage">
        <HeroSection />
        
        <MainContent>
          <FeaturedProducts />
          <CategoryShowcase />
          <Testimonials />
          <NewsletterSignup />
        </MainContent>
        
        <Footer />
      </div>
    </HomepageContainer>
  );
};

export default Homepage;