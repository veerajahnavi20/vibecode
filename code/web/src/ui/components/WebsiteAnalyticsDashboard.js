import React, { useState, useEffect } from 'react';
import { connect } from 'react-redux';
import AnalyticsDashboard from '../../modules/analytics/UserBehaviorTracker';
import CraftStoreNavigation from './CraftStoreNavigation';
import PersonalizationComponent from '../../modules/personalization/PersonalizationEngine';
import ContentHierarchy from './ContentHierarchy';
import { trackUserBehavior, fetchAnalyticsData } from '../../modules/analytics/analyticsActions';

const WebsiteAnalyticsDashboard = ({ 
  userData, 
  analyticsData, 
  trackUserBehavior, 
  fetchAnalyticsData 
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initializeDashboard = async () => {
      setIsLoading(true);
      try {
        await fetchAnalyticsData();
        trackUserBehavior({
          type: 'dashboard_view',
          page: 'analytics_dashboard',
          timestamp: Date.now()
        });
      } catch (error) {
        console.error('Failed to initialize dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    };

    initializeDashboard();
  }, [fetchAnalyticsData, trackUserBehavior]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    trackUserBehavior({
      type: 'tab_change',
      tab: tabId,
      page: 'analytics_dashboard'
    });
  };

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: '📊',
      component: <AnalyticsDashboard />
    },
    {
      id: 'navigation',
      label: 'Navigation',
      icon: '🧭',
      component: <CraftStoreNavigation />
    },
    {
      id: 'personalization',
      label: 'Personalization',
      icon: '🎯',
      component: <PersonalizationComponent />
    },
    {
      id: 'content',
      label: 'Content Hierarchy',
      icon: '📝',
      component: <ContentHierarchy />
    }
  ];

  const getQuickStats = () => {
    if (!analyticsData) return null;

    return [
      {
        label: 'Total Visitors',
        value: analyticsData.totalVisitors || 0,
        change: '+12%',
        trend: 'up'
      },
      {
        label: 'Bounce Rate',
        value: `${analyticsData.bounceRate || 0}%`,
        change: '-5%',
        trend: 'down'
      },
      {
        label: 'Avg. Session',
        value: `${Math.round((analyticsData.avgSessionDuration || 0) / 60)}m`,
        change: '+8%',
        trend: 'up'
      },
      {
        label: 'Conversion Rate',
        value: `${analyticsData.conversionRate || 0}%`,
        change: '+3%',
        trend: 'up'
      }
    ];
  };

  if (isLoading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your analytics dashboard...</p>
      </div>
    );
  }

  return (
    <div className="website-analytics-dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Website Analytics & Optimization Dashboard</h1>
          <p>Monitor user behavior, optimize navigation, and personalize experiences</p>
        </div>
        <div className="header-actions">
          <button 
            className="refresh-button"
            onClick={() => fetchAnalyticsData()}
            data-track="refresh-dashboard"
          >
            🔄 Refresh Data
          </button>
          <button 
            className="export-button"
            onClick={() => trackUserBehavior({ type: 'export_data' })}
            data-track="export-data"
          >
            📊 Export Report
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        {getQuickStats()?.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-header">
              <span className="stat-label">{stat.label}</span>
              <span className={`stat-change ${stat.trend}`}>
                {stat.change}
              </span>
            </div>
            <div className="stat-value">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Navigation Tabs */}
      <div className="dashboard-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => handleTabChange(tab.id)}
            data-track={`tab-${tab.id}`}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {tabs.find(tab => tab.id === activeTab)?.component}
      </div>

      {/* Insights Panel */}
      <div className="insights-panel">
        <h3>💡 Key Insights & Recommendations</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <div className="insight-icon">🎯</div>
            <h4>User Retention</h4>
            <p>Focus on improving page load times and adding compelling CTAs to reduce bounce rate.</p>
          </div>
          <div className="insight-card">
            <div className="insight-icon">🧭</div>
            <h4>Navigation Optimization</h4>
            <p>Your mega menu navigation is performing well. Consider adding breadcrumbs for better UX.</p>
          </div>
          <div className="insight-card">
            <div className="insight-icon">🎨</div>
            <h4>Content Engagement</h4>
            <p>Video content and interactive elements show 40% higher engagement rates.</p>
          </div>
          <div className="insight-card">
            <div className="insight-icon">📱</div>
            <h4>Mobile Experience</h4>
            <p>Mobile users prefer simplified navigation. Consider a mobile-first approach.</p>
          </div>
        </div>
      </div>

      {/* Action Items */}
      <div className="action-items">
        <h3>🚀 Recommended Actions</h3>
        <div className="action-list">
          <div className="action-item">
            <div className="action-priority high">High Priority</div>
            <div className="action-content">
              <h4>Implement Exit-Intent Popups</h4>
              <p>Add exit-intent popups to capture leaving visitors and reduce bounce rate.</p>
              <button className="action-button">Implement Now</button>
            </div>
          </div>
          <div className="action-item">
            <div className="action-priority medium">Medium Priority</div>
            <div className="action-content">
              <h4>Optimize Page Load Speed</h4>
              <p>Compress images and optimize code to improve page load times by 30%.</p>
              <button className="action-button">Optimize</button>
            </div>
          </div>
          <div className="action-item">
            <div className="action-priority low">Low Priority</div>
            <div className="action-content">
              <h4>Add Social Proof Elements</h4>
              <p>Include customer reviews and testimonials to build trust and increase conversions.</p>
              <button className="action-button">Add Reviews</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = (state) => ({
  userData: state.user?.data,
  analyticsData: state.analytics?.data
});

const mapDispatchToProps = {
  trackUserBehavior,
  fetchAnalyticsData
};

export default connect(mapStateToProps, mapDispatchToProps)(WebsiteAnalyticsDashboard);