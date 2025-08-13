import React from 'react';
import PortfolioGridLayout from '../components/Layouts/PortfolioGridLayout';

const PortfolioExample = () => {
  const samplePortfolioItems = [
    {
      id: 1,
      title: "E-commerce Platform Redesign",
      description: "Complete redesign of a major e-commerce platform, improving user experience and increasing conversion rates by 40%.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      category: "web design",
      tags: ["React", "Node.js", "MongoDB", "AWS"],
      details: {
        "Client": "Fashion Retailer",
        "Duration": "6 months",
        "Team Size": "8 developers",
        "Technologies": "React, Node.js, MongoDB"
      },
      liveUrl: "https://example-ecommerce.com",
      githubUrl: "https://github.com/example/ecommerce"
    },
    {
      id: 2,
      title: "Mobile Banking App",
      description: "Cross-platform mobile banking application with biometric authentication and real-time transaction monitoring.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      category: "mobile apps",
      tags: ["React Native", "Firebase", "Stripe", "Biometrics"],
      details: {
        "Client": "Digital Bank",
        "Duration": "8 months",
        "Team Size": "12 developers",
        "Technologies": "React Native, Firebase, Stripe"
      },
      liveUrl: "https://apps.apple.com/example",
      githubUrl: "https://github.com/example/banking-app"
    },
    {
      id: 3,
      title: "Brand Identity Design",
      description: "Complete brand identity design including logo, color palette, typography, and brand guidelines for a tech startup.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      category: "branding",
      tags: ["Logo Design", "Brand Guidelines", "Typography", "Color Theory"],
      details: {
        "Client": "Tech Startup",
        "Duration": "3 months",
        "Team Size": "3 designers",
        "Deliverables": "Logo, Guidelines, Assets"
      }
    },
    {
      id: 4,
      title: "Product Photography Series",
      description: "Professional product photography for a luxury cosmetics brand, featuring lifestyle and studio shots.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      category: "photography",
      tags: ["Product Photography", "Studio Lighting", "Post-processing", "Lifestyle"],
      details: {
        "Client": "Luxury Cosmetics",
        "Duration": "2 months",
        "Team Size": "2 photographers",
        "Deliverables": "200+ images"
      }
    },
    {
      id: 5,
      title: "Dashboard Analytics Platform",
      description: "Real-time analytics dashboard with interactive charts, data visualization, and custom reporting features.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      category: "web design",
      tags: ["Vue.js", "D3.js", "Python", "PostgreSQL"],
      details: {
        "Client": "SaaS Company",
        "Duration": "4 months",
        "Team Size": "6 developers",
        "Technologies": "Vue.js, D3.js, Python"
      },
      liveUrl: "https://analytics.example.com",
      githubUrl: "https://github.com/example/analytics"
    },
    {
      id: 6,
      title: "Illustration Collection",
      description: "Custom illustration collection for a children's book publisher, featuring whimsical characters and scenes.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      category: "illustration",
      tags: ["Digital Art", "Character Design", "Children's Books", "Adobe Illustrator"],
      details: {
        "Client": "Children's Publisher",
        "Duration": "5 months",
        "Team Size": "2 illustrators",
        "Deliverables": "50 illustrations"
      }
    },
    {
      id: 7,
      title: "Restaurant Management System",
      description: "Comprehensive restaurant management system with inventory tracking, order management, and staff scheduling.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      category: "web design",
      tags: ["Angular", "Java", "MySQL", "Docker"],
      details: {
        "Client": "Restaurant Chain",
        "Duration": "7 months",
        "Team Size": "10 developers",
        "Technologies": "Angular, Java, MySQL"
      },
      liveUrl: "https://restaurant.example.com",
      githubUrl: "https://github.com/example/restaurant-system"
    },
    {
      id: 8,
      title: "Fitness Tracking App",
      description: "Mobile fitness tracking application with workout plans, progress monitoring, and social features.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      category: "mobile apps",
      tags: ["Flutter", "Firebase", "HealthKit", "Google Fit"],
      details: {
        "Client": "Fitness Startup",
        "Duration": "6 months",
        "Team Size": "8 developers",
        "Technologies": "Flutter, Firebase, Health APIs"
      },
      liveUrl: "https://apps.apple.com/fitness-app",
      githubUrl: "https://github.com/example/fitness-app"
    }
  ];

  const customCategories = ['all', 'web design', 'mobile apps', 'branding', 'photography', 'illustration'];

  return (
    <PortfolioGridLayout
      portfolioItems={samplePortfolioItems}
      categories={customCategories}
    >
      <div style={{ 
        background: 'white', 
        padding: '3rem 2rem', 
        borderRadius: '15px', 
        marginTop: '2rem',
        textAlign: 'center',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)'
      }}>
        <h2 style={{ color: '#2d3748', marginBottom: '1rem' }}>Ready to Start Your Project?</h2>
        <p style={{ color: '#718096', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Let's work together to bring your vision to life. Our team of experts is ready to help you create something amazing.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button style={{
            background: 'linear-gradient(45deg, #667eea, #764ba2)',
            color: 'white',
            border: 'none',
            padding: '1rem 2rem',
            borderRadius: '50px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>
            Start a Project
          </button>
          <button style={{
            background: 'transparent',
            color: '#667eea',
            border: '2px solid #667eea',
            padding: '1rem 2rem',
            borderRadius: '50px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease'
          }}>
            View Case Studies
          </button>
        </div>
      </div>
    </PortfolioGridLayout>
  );
};

export default PortfolioExample;