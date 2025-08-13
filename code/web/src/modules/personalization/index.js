// Main Personalization System Integration
// This file provides a unified interface for all personalization features

// Core Personalization Engine
export { 
  PersonalizationProvider, 
  usePersonalization 
} from './PersonalizationEngine';

// AI-Powered Recommendation System
export { 
  RecommendationEngine, 
  useRecommendationEngine, 
  RecommendationDisplay 
} from './RecommendationEngine';

// Personalized Dashboard
export { 
  PersonalizedDashboard 
} from './PersonalizedDashboard';

// Smart Notification System
export { 
  SmartNotificationSystem, 
  useSmartNotifications, 
  NotificationDisplay, 
  NotificationSettings 
} from './SmartNotificationSystem';

// Loyalty and Gamification System
export { 
  LoyaltyGamificationSystem, 
  useLoyaltyGamification, 
  LoyaltyDashboard, 
  AchievementPopup, 
  PointsHistory 
} from './LoyaltyGamificationSystem';

// Import styles
import './personalization.css';

// Enhanced Product Component with Personalization
export function EnhancedProductDetail({ product, userId }) {
  const { trackUserBehavior, generateRecommendations } = usePersonalization();
  const { getRealTimeRecommendations } = useRecommendationEngine();
  const { awardPointsForAction } = useLoyaltyGamification();

  useEffect(() => {
    // Track product view
    trackUserBehavior('product_view', { 
      productId: product.id, 
      category: product.category,
      price: product.price 
    });

    // Award points for viewing
    awardPointsForAction('product_view', { productId: product.id });

    // Get real-time recommendations based on this product
    getRealTimeRecommendations({
      currentProduct: product,
      userId,
      timestamp: new Date().toISOString()
    });
  }, [product.id]);

  const handleAddToCart = () => {
    trackUserBehavior('add_to_cart', { 
      productId: product.id, 
      price: product.price 
    });
    awardPointsForAction('cart_add', { productId: product.id });
  };

  const handlePurchase = () => {
    trackUserBehavior('purchase', { 
      productId: product.id, 
      price: product.price 
    });
    awardPointsForAction('purchase', { 
      productId: product.id, 
      orderValue: product.price 
    });
  };

  return (
    <div className="enhanced-product-detail">
      {/* Existing product detail content */}
      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="price">${product.price}</p>
        <p className="description">{product.description}</p>
        
        <div className="product-actions">
          <button onClick={handleAddToCart} className="add-to-cart-btn">
            Add to Cart
          </button>
          <button onClick={handlePurchase} className="buy-now-btn">
            Buy Now
          </button>
        </div>
      </div>

      {/* Personalized recommendations */}
      <div className="personalized-recommendations">
        <h3>You might also like</h3>
        <RecommendationDisplay 
          recommendations={recommendations}
          onProductClick={(recProduct) => {
            trackUserBehavior('recommendation_click', { 
              fromProduct: product.id, 
              toProduct: recProduct.id 
            });
            window.location.href = `/product/${recProduct.id}`;
          }}
        />
      </div>
    </div>
  );
}

// Enhanced Homepage with Personalization
export function EnhancedHomepage({ userId }) {
  const { state, getPersonalizedContent } = usePersonalization();
  const { generateRecommendations } = useRecommendationEngine();
  const [personalizedContent, setPersonalizedContent] = useState({});

  useEffect(() => {
    if (userId) {
      // Load personalized homepage content
      loadPersonalizedHomepage();
      // Generate recommendations
      generateRecommendations(userId, state.behaviorData, state.userPreferences);
    }
  }, [userId, state.behaviorData, state.userPreferences]);

  const loadPersonalizedHomepage = async () => {
    const content = await getPersonalizedContent('homepage');
    setPersonalizedContent(content);
  };

  return (
    <div className="enhanced-homepage">
      {/* Personalized Hero Banner */}
      {personalizedContent.heroBanner && (
        <div className="personalized-hero">
          <h1>{personalizedContent.heroBanner.title}</h1>
          <p>{personalizedContent.heroBanner.description}</p>
          <button className="cta-button">
            {personalizedContent.heroBanner.cta}
          </button>
        </div>
      )}

      {/* Personalized Categories */}
      {personalizedContent.categories && (
        <div className="personalized-categories">
          <h2>Categories for You</h2>
          <div className="categories-grid">
            {personalizedContent.categories.map(category => (
              <div key={category.id} className="category-card">
                <img src={category.image} alt={category.name} />
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Personalized Product Recommendations */}
      <div className="personalized-products">
        <h2>Recommended for You</h2>
        <RecommendationDisplay 
          recommendations={recommendations}
          onProductClick={(product) => {
            trackUserBehavior('homepage_recommendation_click', { 
              productId: product.id 
            });
            window.location.href = `/product/${product.id}`;
          }}
        />
      </div>

      {/* Loyalty Status */}
      <div className="loyalty-status">
        <LoyaltyDashboard userId={userId} />
      </div>
    </div>
  );
}

// Enhanced User Profile with Personalization
export function EnhancedUserProfile({ userId }) {
  const { state, updateUserPreferences } = usePersonalization();
  const { userStats, checkForBadges } = useLoyaltyGamification();
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    if (userId) {
      // Check for new badges/achievements
      checkForNewAchievements();
    }
  }, [userId]);

  const checkForNewAchievements = async () => {
    const newBadges = await checkForBadges();
    if (newBadges.length > 0) {
      setAchievements(newBadges.map(badge => ({
        title: badge.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase()),
        description: `You've earned the ${badge} badge!`
      })));
    }
  };

  const handlePreferenceUpdate = (preferences) => {
    updateUserPreferences(preferences);
    trackUserBehavior('preferences_updated', { preferences });
  };

  return (
    <div className="enhanced-user-profile">
      {/* Personalization Dashboard */}
      <PersonalizedDashboard userId={userId} />

      {/* Notification Settings */}
      <div className="notification-settings-section">
        <h3>Notification Preferences</h3>
        <NotificationSettings 
          userPreferences={state.notificationPreferences}
          onUpdatePreferences={handlePreferenceUpdate}
        />
      </div>

      {/* Loyalty Dashboard */}
      <div className="loyalty-section">
        <LoyaltyDashboard userId={userId} />
      </div>

      {/* Achievement Popups */}
      {achievements.map((achievement, index) => (
        <AchievementPopup 
          key={index}
          achievement={achievement}
          onClose={() => {
            setAchievements(prev => prev.filter((_, i) => i !== index));
          }}
        />
      ))}
    </div>
  );
}

// Main App Integration Component
export function PersonalizationApp({ children, userId }) {
  const { notifications, requestPermission } = useSmartNotifications();

  useEffect(() => {
    // Request notification permission on app load
    requestPermission();
  }, []);

  return (
    <PersonalizationProvider>
      <div className="personalization-app">
        {children}
        
        {/* Global Notification Display */}
        <NotificationDisplay 
          notifications={notifications}
          onDismiss={(index) => {
            // Handle notification dismissal
          }}
          onAction={(notification) => {
            // Handle notification action
            trackUserBehavior('notification_action', { 
              type: notification.type 
            });
          }}
        />
      </div>
    </PersonalizationProvider>
  );
}

// Analytics and Tracking Utilities
export function usePersonalizationAnalytics() {
  const { state, trackUserBehavior } = usePersonalization();

  const trackPageView = (pageName, additionalData = {}) => {
    trackUserBehavior('page_view', {
      page: pageName,
      timestamp: new Date().toISOString(),
      ...additionalData
    });
  };

  const trackConversion = (conversionType, value, additionalData = {}) => {
    trackUserBehavior('conversion', {
      type: conversionType,
      value,
      timestamp: new Date().toISOString(),
      ...additionalData
    });
  };

  const trackEngagement = (engagementType, additionalData = {}) => {
    trackUserBehavior('engagement', {
      type: engagementType,
      timestamp: new Date().toISOString(),
      ...additionalData
    });
  };

  return {
    trackPageView,
    trackConversion,
    trackEngagement,
    userBehavior: state.behaviorData,
    userPreferences: state.userPreferences
  };
}

// Configuration and Setup
export const PERSONALIZATION_CONFIG = {
  // Engagement thresholds
  engagementThresholds: {
    low: 30,
    medium: 60,
    high: 80
  },

  // Notification settings
  notificationSettings: {
    defaultFrequency: 'weekly',
    maxNotificationsPerDay: 5,
    quietHours: {
      start: '22:00',
      end: '08:00'
    }
  },

  // Loyalty system settings
  loyaltySettings: {
    pointsMultiplier: 1,
    streakBonus: 0.1,
    levelThresholds: [0, 100, 250, 500, 1000, 2000, 5000, 10000]
  },

  // Recommendation settings
  recommendationSettings: {
    maxRecommendations: 10,
    confidenceThreshold: 0.3,
    updateFrequency: 'daily'
  }
};

// Export default configuration
export default {
  PersonalizationProvider,
  usePersonalization,
  RecommendationEngine,
  useRecommendationEngine,
  PersonalizedDashboard,
  SmartNotificationSystem,
  useSmartNotifications,
  LoyaltyGamificationSystem,
  useLoyaltyGamification,
  EnhancedProductDetail,
  EnhancedHomepage,
  EnhancedUserProfile,
  PersonalizationApp,
  usePersonalizationAnalytics,
  PERSONALIZATION_CONFIG
};