import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import { setPersonalizationData, getPersonalizationSuggestions } from '../analytics/analyticsActions';

class PersonalizationEngine {
  constructor() {
    this.userProfile = this.loadUserProfile();
    this.preferences = this.loadPreferences();
    this.browsingHistory = this.loadBrowsingHistory();
    this.recommendations = [];
  }

  loadUserProfile() {
    const stored = localStorage.getItem('userProfile');
    return stored ? JSON.parse(stored) : {
      interests: [],
      skillLevel: 'beginner',
      preferredCategories: [],
      lastVisit: null,
      totalVisits: 0
    };
  }

  loadPreferences() {
    const stored = localStorage.getItem('userPreferences');
    return stored ? JSON.parse(stored) : {
      priceRange: 'medium',
      preferredBrands: [],
      notificationSettings: {
        newArrivals: true,
        sales: true,
        tutorials: true,
        projectIdeas: true
      }
    };
  }

  loadBrowsingHistory() {
    const stored = localStorage.getItem('browsingHistory');
    return stored ? JSON.parse(stored) : [];
  }

  updateUserProfile(data) {
    this.userProfile = { ...this.userProfile, ...data };
    localStorage.setItem('userProfile', JSON.stringify(this.userProfile));
  }

  updatePreferences(preferences) {
    this.preferences = { ...this.preferences, ...preferences };
    localStorage.setItem('userPreferences', JSON.stringify(this.preferences));
  }

  addToBrowsingHistory(pageData) {
    const historyEntry = {
      url: pageData.url,
      title: pageData.title,
      category: pageData.category,
      timestamp: Date.now(),
      timeSpent: pageData.timeSpent || 0
    };

    this.browsingHistory.unshift(historyEntry);
    
    // Keep only last 50 entries
    if (this.browsingHistory.length > 50) {
      this.browsingHistory = this.browsingHistory.slice(0, 50);
    }

    localStorage.setItem('browsingHistory', JSON.stringify(this.browsingHistory));
    this.updateInterests();
  }

  updateInterests() {
    const categoryCount = {};
    const recentHistory = this.browsingHistory.slice(0, 10);

    recentHistory.forEach(entry => {
      if (entry.category) {
        categoryCount[entry.category] = (categoryCount[entry.category] || 0) + 1;
      }
    });

    const interests = Object.entries(categoryCount)
      .map(([category, count]) => ({
        category,
        score: count / recentHistory.length
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    this.userProfile.interests = interests;
    this.updateUserProfile(this.userProfile);
  }

  getPersonalizedRecommendations() {
    const recommendations = {
      products: this.getProductRecommendations(),
      content: this.getContentRecommendations(),
      categories: this.getCategoryRecommendations(),
      projects: this.getProjectRecommendations()
    };

    return recommendations;
  }

  getProductRecommendations() {
    const interests = this.userProfile.interests;
    const recommendations = [];

    interests.forEach(interest => {
      // This would typically fetch from your product database
      const products = this.getProductsByCategory(interest.category);
      recommendations.push(...products.slice(0, 3));
    });

    return recommendations.slice(0, 6);
  }

  getContentRecommendations() {
    const skillLevel = this.userProfile.skillLevel;
    const interests = this.userProfile.interests;
    const recommendations = [];

    interests.forEach(interest => {
      const content = this.getContentByCategory(interest.category, skillLevel);
      recommendations.push(...content.slice(0, 2));
    });

    return recommendations.slice(0, 4);
  }

  getCategoryRecommendations() {
    return this.userProfile.interests.map(interest => ({
      category: interest.category,
      score: interest.score,
      url: `/category/${interest.category.toLowerCase().replace(/\s+/g, '-')}`
    }));
  }

  getProjectRecommendations() {
    const skillLevel = this.userProfile.skillLevel;
    const interests = this.userProfile.interests;
    
    return interests.map(interest => ({
      title: `${interest.category} Project Ideas`,
      difficulty: skillLevel,
      category: interest.category,
      url: `/projects/${interest.category.toLowerCase().replace(/\s+/g, '-')}`
    }));
  }

  // Mock data methods - in production, these would fetch from your API
  getProductsByCategory(category) {
    const productMap = {
      'Paper & Cardstock': [
        { id: 1, name: 'Premium Scrapbook Paper Set', price: 12.99, image: '📄' },
        { id: 2, name: 'Cardstock Variety Pack', price: 8.99, image: '📋' },
        { id: 3, name: 'Origami Paper Collection', price: 6.99, image: '🦋' }
      ],
      'Yarn & Knitting': [
        { id: 4, name: 'Soft Acrylic Yarn', price: 4.99, image: '🧶' },
        { id: 5, name: 'Knitting Needle Set', price: 15.99, image: '🪡' },
        { id: 6, name: 'Crochet Hook Collection', price: 12.99, image: '🎣' }
      ],
      'Fabric & Sewing': [
        { id: 7, name: 'Cotton Fabric Bundle', price: 18.99, image: '🧵' },
        { id: 8, name: 'Sewing Kit Essentials', price: 24.99, image: '✂️' },
        { id: 9, name: 'Thread Assortment', price: 9.99, image: '🧶' }
      ]
    };

    return productMap[category] || [];
  }

  getContentByCategory(category, skillLevel) {
    const contentMap = {
      'Paper & Cardstock': [
        { title: 'Scrapbooking for Beginners', type: 'tutorial', difficulty: 'beginner' },
        { title: 'Advanced Card Making Techniques', type: 'tutorial', difficulty: 'advanced' },
        { title: 'Paper Crafting Tips & Tricks', type: 'article', difficulty: 'intermediate' }
      ],
      'Yarn & Knitting': [
        { title: 'Learn to Knit: Basic Stitches', type: 'tutorial', difficulty: 'beginner' },
        { title: 'Crochet Patterns for Beginners', type: 'tutorial', difficulty: 'beginner' },
        { title: 'Advanced Knitting Techniques', type: 'tutorial', difficulty: 'advanced' }
      ]
    };

    const content = contentMap[category] || [];
    return content.filter(item => item.difficulty === skillLevel || item.difficulty === 'beginner');
  }

  getPersonalizedGreeting() {
    const hour = new Date().getHours();
    let greeting = 'Hello';
    
    if (hour < 12) greeting = 'Good morning';
    else if (hour < 17) greeting = 'Good afternoon';
    else greeting = 'Good evening';

    const name = this.userProfile.name || 'Craft Enthusiast';
    const interests = this.userProfile.interests[0]?.category || 'crafting';

    return `${greeting}, ${name}! Ready to explore some ${interests.toLowerCase()}?`;
  }

  shouldShowPersonalizedContent() {
    return this.userProfile.totalVisits > 2 && this.userProfile.interests.length > 0;
  }
}

// React Component for Personalization
const PersonalizationComponent = ({ userData, setPersonalizationData }) => {
  const [engine, setEngine] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [showPersonalization, setShowPersonalization] = useState(false);

  useEffect(() => {
    const personalizationEngine = new PersonalizationEngine();
    setEngine(personalizationEngine);

    if (personalizationEngine.shouldShowPersonalizedContent()) {
      setShowPersonalization(true);
      const recs = personalizationEngine.getPersonalizedRecommendations();
      setRecommendations(recs);
    }
  }, []);

  const handlePreferenceUpdate = (preferences) => {
    if (engine) {
      engine.updatePreferences(preferences);
      setPersonalizationData({
        preferences: engine.preferences,
        history: engine.browsingHistory,
        interests: engine.userProfile.interests
      });
    }
  };

  if (!showPersonalization || !recommendations) {
    return null;
  }

  return (
    <div className="personalization-section">
      <div className="personalized-greeting">
        <h2>{engine?.getPersonalizedGreeting()}</h2>
      </div>

      {/* Personalized Recommendations */}
      <div className="personalized-recommendations">
        <div className="recommendation-section">
          <h3>Recommended for You</h3>
          <div className="product-recommendations">
            {recommendations.products.map((product, index) => (
              <div key={index} className="product-card" data-track={`personalized-product-${product.id}`}>
                <div className="product-image">{product.image}</div>
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p className="product-price">${product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="recommendation-section">
          <h3>Content You Might Like</h3>
          <div className="content-recommendations">
            {recommendations.content.map((content, index) => (
              <div key={index} className="content-card" data-track={`personalized-content-${index}`}>
                <h4>{content.title}</h4>
                <p className="content-type">{content.type}</p>
                <span className="difficulty-badge">{content.difficulty}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="recommendation-section">
          <h3>Explore These Categories</h3>
          <div className="category-recommendations">
            {recommendations.categories.map((category, index) => (
              <div key={index} className="category-card" data-track={`personalized-category-${category.category}`}>
                <h4>{category.category}</h4>
                <div className="interest-score">
                  <div className="score-bar" style={{ width: `${category.score * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Preference Settings */}
      <div className="preference-settings">
        <h3>Customize Your Experience</h3>
        <div className="preference-options">
          <div className="preference-group">
            <label>Skill Level:</label>
            <select 
              defaultValue={engine?.userProfile.skillLevel}
              onChange={(e) => handlePreferenceUpdate({ skillLevel: e.target.value })}
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          <div className="preference-group">
            <label>Price Range:</label>
            <select 
              defaultValue={engine?.preferences.priceRange}
              onChange={(e) => handlePreferenceUpdate({ priceRange: e.target.value })}
            >
              <option value="budget">Budget</option>
              <option value="medium">Medium</option>
              <option value="premium">Premium</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  userData: state.user?.data
});

const mapDispatchToProps = {
  setPersonalizationData
};

export default connect(mapStateToProps, mapDispatchToProps)(PersonalizationComponent);
export { PersonalizationEngine };