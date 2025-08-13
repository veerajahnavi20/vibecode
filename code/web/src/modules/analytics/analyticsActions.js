// Analytics Action Types
export const ANALYTICS_ACTIONS = {
  TRACK_USER_BEHAVIOR: 'TRACK_USER_BEHAVIOR',
  ANALYZE_DROP_OFF_POINTS: 'ANALYZE_DROP_OFF_POINTS',
  UPDATE_ANALYTICS_DATA: 'UPDATE_ANALYTICS_DATA',
  SET_PERSONALIZATION_DATA: 'SET_PERSONALIZATION_DATA',
  FETCH_ANALYTICS: 'FETCH_ANALYTICS',
  FETCH_ANALYTICS_SUCCESS: 'FETCH_ANALYTICS_SUCCESS',
  FETCH_ANALYTICS_FAILURE: 'FETCH_ANALYTICS_FAILURE'
};

// Action Creators
export const trackUserBehavior = (behaviorData) => ({
  type: ANALYTICS_ACTIONS.TRACK_USER_BEHAVIOR,
  payload: {
    ...behaviorData,
    timestamp: Date.now(),
    userId: behaviorData.userId || 'anonymous'
  }
});

export const analyzeDropOffPoints = (pageData) => ({
  type: ANALYTICS_ACTIONS.ANALYZE_DROP_OFF_POINTS,
  payload: {
    pageUrl: pageData.url,
    dropOffRate: pageData.dropOffRate,
    averageTimeOnPage: pageData.averageTimeOnPage,
    scrollDepth: pageData.scrollDepth,
    recommendations: pageData.recommendations
  }
});

export const updateAnalyticsData = (data) => ({
  type: ANALYTICS_ACTIONS.UPDATE_ANALYTICS_DATA,
  payload: data
});

export const setPersonalizationData = (userData) => ({
  type: ANALYTICS_ACTIONS.SET_PERSONALIZATION_DATA,
  payload: {
    userPreferences: userData.preferences,
    browsingHistory: userData.history,
    interests: userData.interests,
    lastVisit: Date.now()
  }
});

export const fetchAnalytics = () => ({
  type: ANALYTICS_ACTIONS.FETCH_ANALYTICS
});

export const fetchAnalyticsSuccess = (data) => ({
  type: ANALYTICS_ACTIONS.FETCH_ANALYTICS_SUCCESS,
  payload: data
});

export const fetchAnalyticsFailure = (error) => ({
  type: ANALYTICS_ACTIONS.FETCH_ANALYTICS_FAILURE,
  payload: error
});

// Async Actions
export const fetchAnalyticsData = () => {
  return async (dispatch) => {
    dispatch(fetchAnalytics());
    
    try {
      // In production, this would fetch from your analytics API
      const response = await fetch('/api/analytics');
      const data = await response.json();
      
      dispatch(fetchAnalyticsSuccess(data));
    } catch (error) {
      dispatch(fetchAnalyticsFailure(error.message));
    }
  };
};

export const sendAnalyticsEvent = (eventData) => {
  return async (dispatch) => {
    dispatch(trackUserBehavior(eventData));
    
    try {
      // Send to analytics service
      await fetch('/api/analytics/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(eventData)
      });
    } catch (error) {
      console.error('Failed to send analytics event:', error);
    }
  };
};

// Analytics Utility Functions
export const calculateDropOffRate = (pageViews, exits) => {
  return pageViews > 0 ? (exits / pageViews) * 100 : 0;
};

export const generateRecommendations = (analyticsData) => {
  const recommendations = [];
  
  // High drop-off rate
  if (analyticsData.dropOffRate > 60) {
    recommendations.push({
      priority: 'high',
      category: 'retention',
      title: 'High Drop-off Rate',
      description: 'Users are leaving your site too quickly',
      suggestions: [
        'Improve page load times',
        'Add compelling above-the-fold content',
        'Implement exit-intent popups',
        'Review and optimize CTAs'
      ]
    });
  }
  
  // Low scroll depth
  if (analyticsData.averageScrollDepth < 40) {
    recommendations.push({
      priority: 'medium',
      category: 'engagement',
      title: 'Low Scroll Depth',
      description: 'Users aren\'t engaging with your content',
      suggestions: [
        'Improve content hierarchy',
        'Add engaging visuals and videos',
        'Break up long text with subheadings',
        'Include interactive elements'
      ]
    });
  }
  
  // Short session duration
  if (analyticsData.averageSessionDuration < 60000) {
    recommendations.push({
      priority: 'high',
      category: 'engagement',
      title: 'Short Session Duration',
      description: 'Users aren\'t spending enough time on your site',
      suggestions: [
        'Add related content suggestions',
        'Improve navigation structure',
        'Create compelling product recommendations',
        'Add social proof elements'
      ]
    });
  }
  
  // High bounce rate
  if (analyticsData.bounceRate > 70) {
    recommendations.push({
      priority: 'high',
      category: 'retention',
      title: 'High Bounce Rate',
      description: 'Users are leaving after viewing only one page',
      suggestions: [
        'Improve landing page relevance',
        'Add internal linking opportunities',
        'Create compelling next-step CTAs',
        'Optimize for user intent'
      ]
    });
  }
  
  return recommendations;
};

export const getPersonalizationSuggestions = (userData) => {
  const suggestions = [];
  
  if (userData.browsingHistory && userData.browsingHistory.length > 0) {
    const recentPages = userData.browsingHistory.slice(-5);
    const interests = analyzeInterests(recentPages);
    
    suggestions.push({
      type: 'content_recommendation',
      title: 'Based on your recent activity',
      items: interests.map(interest => ({
        title: interest.title,
        url: interest.url,
        relevance: interest.score
      }))
    });
  }
  
  if (userData.preferences) {
    suggestions.push({
      type: 'preference_based',
      title: 'Tailored to your preferences',
      items: userData.preferences.map(pref => ({
        title: pref.category,
        url: `/category/${pref.category}`,
        relevance: pref.interest
      }))
    });
  }
  
  return suggestions;
};

const analyzeInterests = (pages) => {
  // Simple interest analysis based on page categories
  const categoryCount = {};
  
  pages.forEach(page => {
    const category = page.category || 'general';
    categoryCount[category] = (categoryCount[category] || 0) + 1;
  });
  
  return Object.entries(categoryCount)
    .map(([category, count]) => ({
      title: category,
      url: `/category/${category}`,
      score: count / pages.length
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
};