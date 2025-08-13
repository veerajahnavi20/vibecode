import React, { useState, useEffect } from 'react';
import { usePersonalization } from './PersonalizationEngine';
import { useRecommendationEngine, RecommendationDisplay } from './RecommendationEngine';
import axios from 'axios';

export function PersonalizedDashboard({ userId }) {
  const { state, trackUserBehavior, calculateEngagementScore } = usePersonalization();
  const { recommendations, loading, generateRecommendations } = useRecommendationEngine();
  const [dashboardData, setDashboardData] = useState({
    recentActivity: [],
    personalizedStats: {},
    loyaltyPoints: 0,
    upcomingDeliveries: [],
    styleInsights: {}
  });
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (userId) {
      loadDashboardData();
      generateRecommendations(userId, state.behaviorData, state.userPreferences);
    }
  }, [userId, state.behaviorData, state.userPreferences]);

  const loadDashboardData = async () => {
    try {
      const response = await axios.get(`/api/dashboard/personalized/${userId}`, {
        params: {
          preferences: state.userPreferences,
          behaviorData: state.behaviorData
        }
      });
      setDashboardData(response.data);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    trackUserBehavior('dashboard_tab_change', { tab });
  };

  const handleProductClick = (product) => {
    trackUserBehavior('product_click', { productId: product.id, source: 'dashboard' });
    // Navigate to product detail page
    window.location.href = `/product/${product.id}`;
  };

  const engagementScore = calculateEngagementScore();

  return (
    <div className="personalized-dashboard">
      <div className="dashboard-header">
        <h1>Your Personalized Dashboard</h1>
        <div className="engagement-score">
          <span className="score-label">Engagement Score:</span>
          <span className={`score-value ${engagementScore > 70 ? 'high' : engagementScore > 40 ? 'medium' : 'low'}`}>
            {engagementScore}%
          </span>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button 
          className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => handleTabChange('overview')}
        >
          Overview
        </button>
        <button 
          className={`tab ${activeTab === 'recommendations' ? 'active' : ''}`}
          onClick={() => handleTabChange('recommendations')}
        >
          Recommendations
        </button>
        <button 
          className={`tab ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => handleTabChange('activity')}
        >
          Activity
        </button>
        <button 
          className={`tab ${activeTab === 'insights' ? 'active' : ''}`}
          onClick={() => handleTabChange('insights')}
        >
          Style Insights
        </button>
      </div>

      <div className="dashboard-content">
        {activeTab === 'overview' && (
          <OverviewTab 
            dashboardData={dashboardData}
            recommendations={recommendations}
            engagementScore={engagementScore}
            onProductClick={handleProductClick}
          />
        )}

        {activeTab === 'recommendations' && (
          <RecommendationsTab 
            recommendations={recommendations}
            loading={loading}
            onProductClick={handleProductClick}
          />
        )}

        {activeTab === 'activity' && (
          <ActivityTab 
            recentActivity={dashboardData.recentActivity}
            personalizedStats={dashboardData.personalizedStats}
          />
        )}

        {activeTab === 'insights' && (
          <InsightsTab 
            styleInsights={dashboardData.styleInsights}
            userPreferences={state.userPreferences}
          />
        )}
      </div>
    </div>
  );
}

// Overview Tab Component
function OverviewTab({ dashboardData, recommendations, engagementScore, onProductClick }) {
  return (
    <div className="overview-tab">
      <div className="overview-grid">
        <div className="welcome-section">
          <h2>Welcome back! 👋</h2>
          <p>Here's what's new for you today</p>
        </div>

        <div className="quick-stats">
          <div className="stat-card">
            <h3>Loyalty Points</h3>
            <p className="stat-value">{dashboardData.loyaltyPoints}</p>
            <p className="stat-label">Available for rewards</p>
          </div>
          <div className="stat-card">
            <h3>Next Delivery</h3>
            <p className="stat-value">
              {dashboardData.upcomingDeliveries.length > 0 
                ? new Date(dashboardData.upcomingDeliveries[0].date).toLocaleDateString()
                : 'No upcoming'
              }
            </p>
            <p className="stat-label">Your next crate</p>
          </div>
          <div className="stat-card">
            <h3>Engagement</h3>
            <p className={`stat-value ${engagementScore > 70 ? 'high' : engagementScore > 40 ? 'medium' : 'low'}`}>
              {engagementScore}%
            </p>
            <p className="stat-label">Your activity level</p>
          </div>
        </div>

        <div className="featured-recommendations">
          <h3>Featured for You</h3>
          <div className="featured-grid">
            {recommendations.products.slice(0, 4).map(product => (
              <div 
                key={product.id} 
                className="featured-item"
                onClick={() => onProductClick(product)}
              >
                <img src={product.image} alt={product.name} />
                <h4>{product.name}</h4>
                <p className="price">${product.price}</p>
                <span className="match-badge">{product.confidenceScore}% match</span>
              </div>
            ))}
          </div>
        </div>

        <div className="upcoming-deliveries">
          <h3>Upcoming Deliveries</h3>
          <div className="deliveries-list">
            {dashboardData.upcomingDeliveries.map(delivery => (
              <div key={delivery.id} className="delivery-item">
                <div className="delivery-date">
                  {new Date(delivery.date).toLocaleDateString()}
                </div>
                <div className="delivery-status">
                  {delivery.status}
                </div>
                <div className="delivery-items">
                  {delivery.items.length} items
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Recommendations Tab Component
function RecommendationsTab({ recommendations, loading, onProductClick }) {
  return (
    <div className="recommendations-tab">
      <RecommendationDisplay 
        recommendations={recommendations}
        onProductClick={onProductClick}
        loading={loading}
      />
    </div>
  );
}

// Activity Tab Component
function ActivityTab({ recentActivity, personalizedStats }) {
  return (
    <div className="activity-tab">
      <div className="activity-grid">
        <div className="recent-activity">
          <h3>Recent Activity</h3>
          <div className="activity-list">
            {recentActivity.map(activity => (
              <div key={activity.id} className="activity-item">
                <div className="activity-icon">
                  {activity.type === 'purchase' && '🛒'}
                  {activity.type === 'view' && '👁️'}
                  {activity.type === 'like' && '❤️'}
                  {activity.type === 'delivery' && '📦'}
                </div>
                <div className="activity-content">
                  <p className="activity-text">{activity.description}</p>
                  <p className="activity-time">
                    {new Date(activity.timestamp).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="personalized-stats">
          <h3>Your Stats</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <h4>Total Orders</h4>
              <p>{personalizedStats.totalOrders || 0}</p>
            </div>
            <div className="stat-item">
              <h4>Favorite Categories</h4>
              <p>{personalizedStats.favoriteCategories?.join(', ') || 'None yet'}</p>
            </div>
            <div className="stat-item">
              <h4>Average Order Value</h4>
              <p>${personalizedStats.averageOrderValue || 0}</p>
            </div>
            <div className="stat-item">
              <h4>Return Rate</h4>
              <p>{personalizedStats.returnRate || 0}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Insights Tab Component
function InsightsTab({ styleInsights, userPreferences }) {
  return (
    <div className="insights-tab">
      <div className="insights-grid">
        <div className="style-profile">
          <h3>Your Style Profile</h3>
          <div className="style-attributes">
            {userPreferences.stylePreferences.map(style => (
              <span key={style} className="style-tag">{style}</span>
            ))}
          </div>
        </div>

        <div className="color-analysis">
          <h3>Color Preferences</h3>
          <div className="color-chart">
            {userPreferences.colorPreferences.map(color => (
              <div key={color} className="color-item">
                <div className="color-swatch" style={{ backgroundColor: color }}></div>
                <span>{color}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="size-insights">
          <h3>Size Insights</h3>
          <div className="size-breakdown">
            {userPreferences.sizePreferences.map(size => (
              <div key={size} className="size-item">
                <span className="size-label">{size}</span>
                <div className="size-bar">
                  <div className="size-fill" style={{ width: `${Math.random() * 100}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="trending-for-you">
          <h3>Trending in Your Style</h3>
          <div className="trending-items">
            {styleInsights.trendingItems?.map(item => (
              <div key={item.id} className="trending-item">
                <img src={item.image} alt={item.name} />
                <h4>{item.name}</h4>
                <p className="trend-reason">{item.reason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PersonalizedDashboard;