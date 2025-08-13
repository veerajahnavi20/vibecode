import React from 'react';
import CTAOptimizedLayout from '../components/Layouts/CTAOptimizedLayout';

const CTAExample = () => {
  const primaryCTA = {
    text: 'Start Free Trial',
    href: '#',
    onClick: () => alert('Free trial started!')
  };

  const secondaryCTA = {
    text: 'Learn More',
    href: '#'
  };

  return (
    <CTAOptimizedLayout
      heroTitle="Transform Your Business Today"
      heroSubtitle="Join thousands of companies that have revolutionized their workflow with our innovative platform. Start your journey to success now."
      primaryCTA={primaryCTA}
      secondaryCTA={secondaryCTA}
    >
      <div className="feature-card">
        <div className="feature-icon">🚀</div>
        <h3>Lightning Fast</h3>
        <p>Experience blazing-fast performance that keeps your team productive and your customers happy.</p>
      </div>

      <div className="feature-card">
        <div className="feature-icon">🛡️</div>
        <h3>Enterprise Security</h3>
        <p>Bank-level security ensures your data is always protected with the latest encryption standards.</p>
      </div>

      <div className="feature-card">
        <div className="feature-icon">📊</div>
        <h3>Advanced Analytics</h3>
        <p>Get deep insights into your business performance with our comprehensive analytics dashboard.</p>
      </div>

      <div className="feature-card">
        <div className="feature-icon">🤝</div>
        <h3>24/7 Support</h3>
        <p>Our dedicated support team is always here to help you succeed, day or night.</p>
      </div>

      <div className="feature-card">
        <div className="feature-icon">🔧</div>
        <h3>Easy Integration</h3>
        <p>Seamlessly integrate with your existing tools and workflows in just a few clicks.</p>
      </div>

      <div className="feature-card">
        <div className="feature-icon">📱</div>
        <h3>Mobile Ready</h3>
        <p>Access your dashboard from anywhere with our responsive mobile app and web interface.</p>
      </div>
    </CTAOptimizedLayout>
  );
};

export default CTAExample;