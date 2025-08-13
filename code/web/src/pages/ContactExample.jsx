import React from 'react';
import ContactLayout from '../components/Layouts/ContactLayout';

const ContactExample = () => {
  const customContactInfo = {
    address: '123 Innovation Drive, Tech Valley, CA 94000',
    phone: '+1 (555) 123-4567',
    email: 'hello@techcompany.com',
    hours: 'Monday - Friday: 9:00 AM - 6:00 PM PST'
  };

  const customSocialLinks = [
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com/techcompany' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com/company/techcompany' },
    { name: 'GitHub', icon: '💻', url: 'https://github.com/techcompany' },
    { name: 'YouTube', icon: '📺', url: 'https://youtube.com/techcompany' },
    { name: 'Instagram', icon: '📷', url: 'https://instagram.com/techcompany' }
  ];

  return (
    <ContactLayout
      contactInfo={customContactInfo}
      socialLinks={customSocialLinks}
    >
      <div style={{ 
        background: 'white', 
        padding: '2rem', 
        borderRadius: '12px', 
        marginTop: '2rem',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#2d3748', marginBottom: '1rem' }}>Frequently Asked Questions</h2>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem',
          marginTop: '2rem'
        }}>
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ color: '#2d3748', marginBottom: '0.5rem' }}>How can I get support?</h3>
            <p style={{ color: '#718096' }}>
              Our support team is available 24/7. You can reach us via email, phone, or through our contact form above.
            </p>
          </div>
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ color: '#2d3748', marginBottom: '0.5rem' }}>What are your business hours?</h3>
            <p style={{ color: '#718096' }}>
              We're open Monday through Friday, 9:00 AM to 6:00 PM PST. Emergency support is available 24/7.
            </p>
          </div>
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ color: '#2d3748', marginBottom: '0.5rem' }}>Do you offer consultations?</h3>
            <p style={{ color: '#718096' }}>
              Yes! We offer free 30-minute consultations to discuss your project needs and requirements.
            </p>
          </div>
        </div>
      </div>
    </ContactLayout>
  );
};

export default ContactExample;