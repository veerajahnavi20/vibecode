import { useState, useEffect } from 'react';
import axios from 'axios';

export class RecommendationEngine {
  constructor() {
    this.userSimilarityMatrix = new Map();
    this.productSimilarityMatrix = new Map();
    this.userPreferences = new Map();
  }

  // Collaborative Filtering - Find similar users
  async findSimilarUsers(userId, userPreferences) {
    try {
      const response = await axios.get(`/api/recommendations/similar-users/${userId}`, {
        params: { preferences: userPreferences }
      });
      return response.data.similarUsers;
    } catch (error) {
      console.error('Error finding similar users:', error);
      return [];
    }
  }

  // Content-based filtering - Find similar products
  async findSimilarProducts(productId, userPreferences) {
    try {
      const response = await axios.get(`/api/recommendations/similar-products/${productId}`, {
        params: { preferences: userPreferences }
      });
      return response.data.similarProducts;
    } catch (error) {
      console.error('Error finding similar products:', error);
      return [];
    }
  }

  // Hybrid recommendation combining multiple approaches
  async generateHybridRecommendations(userId, userBehavior, preferences) {
    try {
      const response = await axios.post('/api/recommendations/hybrid', {
        userId,
        behavior: userBehavior,
        preferences,
        algorithm: 'hybrid_cf_content'
      });

      return response.data.recommendations;
    } catch (error) {
      console.error('Error generating hybrid recommendations:', error);
      return [];
    }
  }

  // Real-time recommendation based on current session
  async getRealTimeRecommendations(sessionData, currentProduct = null) {
    try {
      const response = await axios.post('/api/recommendations/realtime', {
        sessionData,
        currentProduct,
        timestamp: new Date().toISOString()
      });

      return response.data.recommendations;
    } catch (error) {
      console.error('Error getting real-time recommendations:', error);
      return [];
    }
  }

  // Seasonal and trend-based recommendations
  async getTrendingRecommendations(userPreferences, season = null) {
    try {
      const response = await axios.get('/api/recommendations/trending', {
        params: {
          preferences: userPreferences,
          season: season || this.getCurrentSeason(),
          limit: 10
        }
      });

      return response.data.trendingProducts;
    } catch (error) {
      console.error('Error getting trending recommendations:', error);
      return [];
    }
  }

  // Personalized offers and discounts
  async getPersonalizedOffers(userId, purchaseHistory, engagementScore) {
    try {
      const response = await axios.post('/api/recommendations/offers', {
        userId,
        purchaseHistory,
        engagementScore,
        algorithm: 'engagement_based_offers'
      });

      return response.data.offers;
    } catch (error) {
      console.error('Error getting personalized offers:', error);
      return [];
    }
  }

  // Next best action recommendation
  async getNextBestAction(userId, currentState) {
    try {
      const response = await axios.post('/api/recommendations/next-best-action', {
        userId,
        currentState,
        algorithm: 'reinforcement_learning'
      });

      return response.data.nextAction;
    } catch (error) {
      console.error('Error getting next best action:', error);
      return null;
    }
  }

  // Utility function to get current season
  getCurrentSeason() {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'fall';
    return 'winter';
  }
}

// React Hook for using the recommendation engine
export function useRecommendationEngine() {
  const [engine] = useState(() => new RecommendationEngine());
  const [recommendations, setRecommendations] = useState({
    products: [],
    offers: [],
    trending: [],
    nextAction: null
  });
  const [loading, setLoading] = useState(false);

  const generateRecommendations = async (userId, userBehavior, preferences) => {
    setLoading(true);
    try {
      const [
        hybridRecs,
        trendingRecs,
        personalizedOffers,
        nextAction
      ] = await Promise.all([
        engine.generateHybridRecommendations(userId, userBehavior, preferences),
        engine.getTrendingRecommendations(preferences),
        engine.getPersonalizedOffers(userId, userBehavior.purchaseHistory, userBehavior.engagementScore),
        engine.getNextBestAction(userId, { behavior: userBehavior, preferences })
      ]);

      setRecommendations({
        products: hybridRecs,
        offers: personalizedOffers,
        trending: trendingRecs,
        nextAction
      });
    } catch (error) {
      console.error('Error generating recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRealTimeRecommendations = async (sessionData, currentProduct) => {
    try {
      const realTimeRecs = await engine.getRealTimeRecommendations(sessionData, currentProduct);
      setRecommendations(prev => ({
        ...prev,
        products: [...realTimeRecs, ...prev.products.slice(0, 5)]
      }));
      return realTimeRecs;
    } catch (error) {
      console.error('Error getting real-time recommendations:', error);
      return [];
    }
  };

  return {
    engine,
    recommendations,
    loading,
    generateRecommendations,
    getRealTimeRecommendations
  };
}

// Recommendation Display Component
export function RecommendationDisplay({ recommendations, onProductClick, loading }) {
  if (loading) {
    return (
      <div className="recommendations-loading">
        <div className="loading-spinner"></div>
        <p>Finding perfect items for you...</p>
      </div>
    );
  }

  return (
    <div className="recommendations-container">
      {recommendations.products.length > 0 && (
        <section className="recommendation-section">
          <h3>Recommended for You</h3>
          <div className="recommendation-grid">
            {recommendations.products.map(product => (
              <div 
                key={product.id} 
                className="recommendation-item"
                onClick={() => onProductClick(product)}
              >
                <img src={product.image} alt={product.name} />
                <h4>{product.name}</h4>
                <p className="price">${product.price}</p>
                <p className="confidence">Match: {product.confidenceScore}%</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {recommendations.offers.length > 0 && (
        <section className="offers-section">
          <h3>Special Offers Just for You</h3>
          <div className="offers-grid">
            {recommendations.offers.map(offer => (
              <div key={offer.id} className="offer-item">
                <h4>{offer.title}</h4>
                <p>{offer.description}</p>
                <span className="discount">{offer.discount}% OFF</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {recommendations.trending.length > 0 && (
        <section className="trending-section">
          <h3>Trending Now</h3>
          <div className="trending-grid">
            {recommendations.trending.map(product => (
              <div 
                key={product.id} 
                className="trending-item"
                onClick={() => onProductClick(product)}
              >
                <img src={product.image} alt={product.name} />
                <h4>{product.name}</h4>
                <p className="trend-score">🔥 {product.trendScore}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {recommendations.nextAction && (
        <section className="next-action-section">
          <h3>Suggested Next Step</h3>
          <div className="next-action-card">
            <h4>{recommendations.nextAction.title}</h4>
            <p>{recommendations.nextAction.description}</p>
            <button className="action-button">
              {recommendations.nextAction.cta}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

export default RecommendationEngine;