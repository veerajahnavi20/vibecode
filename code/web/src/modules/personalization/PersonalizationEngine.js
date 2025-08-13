import { createContext, useContext, useReducer, useEffect } from 'react';
import axios from 'axios';

// Personalization Context
const PersonalizationContext = createContext();

// Action Types
const PERSONALIZATION_ACTIONS = {
  SET_USER_PREFERENCES: 'SET_USER_PREFERENCES',
  UPDATE_BEHAVIOR_DATA: 'UPDATE_BEHAVIOR_DATA',
  SET_RECOMMENDATIONS: 'SET_RECOMMENDATIONS',
  SET_PERSONALIZED_CONTENT: 'SET_PERSONALIZED_CONTENT',
  UPDATE_ENGAGEMENT_METRICS: 'UPDATE_ENGAGEMENT_METRICS',
  SET_NOTIFICATION_PREFERENCES: 'SET_NOTIFICATION_PREFERENCES'
};

// Initial State
const initialState = {
  userPreferences: {
    stylePreferences: [],
    sizePreferences: [],
    colorPreferences: [],
    budgetRange: null,
    occasionPreferences: [],
    brandPreferences: []
  },
  behaviorData: {
    viewedProducts: [],
    cartHistory: [],
    purchaseHistory: [],
    searchHistory: [],
    timeSpentOnPages: {},
    clickPatterns: []
  },
  recommendations: {
    products: [],
    categories: [],
    personalizedOffers: [],
    nextBestAction: null
  },
  personalizedContent: {
    homepageBanner: null,
    featuredProducts: [],
    personalizedCategories: [],
    dynamicPricing: {}
  },
  engagementMetrics: {
    sessionDuration: 0,
    pagesVisited: 0,
    interactionsCount: 0,
    returnVisitCount: 0
  },
  notificationPreferences: {
    email: true,
    push: true,
    sms: false,
    frequency: 'weekly'
  }
};

// Reducer
function personalizationReducer(state, action) {
  switch (action.type) {
    case PERSONALIZATION_ACTIONS.SET_USER_PREFERENCES:
      return {
        ...state,
        userPreferences: { ...state.userPreferences, ...action.payload }
      };
    
    case PERSONALIZATION_ACTIONS.UPDATE_BEHAVIOR_DATA:
      return {
        ...state,
        behaviorData: { ...state.behaviorData, ...action.payload }
      };
    
    case PERSONALIZATION_ACTIONS.SET_RECOMMENDATIONS:
      return {
        ...state,
        recommendations: { ...state.recommendations, ...action.payload }
      };
    
    case PERSONALIZATION_ACTIONS.SET_PERSONALIZED_CONTENT:
      return {
        ...state,
        personalizedContent: { ...state.personalizedContent, ...action.payload }
      };
    
    case PERSONALIZATION_ACTIONS.UPDATE_ENGAGEMENT_METRICS:
      return {
        ...state,
        engagementMetrics: { ...state.engagementMetrics, ...action.payload }
      };
    
    case PERSONALIZATION_ACTIONS.SET_NOTIFICATION_PREFERENCES:
      return {
        ...state,
        notificationPreferences: { ...state.notificationPreferences, ...action.payload }
      };
    
    default:
      return state;
  }
}

// Personalization Engine Hook
export function usePersonalization() {
  const context = useContext(PersonalizationContext);
  if (!context) {
    throw new Error('usePersonalization must be used within a PersonalizationProvider');
  }
  return context;
}

// Personalization Provider Component
export function PersonalizationProvider({ children }) {
  const [state, dispatch] = useReducer(personalizationReducer, initialState);

  // Track user behavior
  const trackUserBehavior = (action, data) => {
    const timestamp = new Date().toISOString();
    const behaviorEvent = {
      action,
      data,
      timestamp,
      sessionId: sessionStorage.getItem('sessionId') || Date.now().toString()
    };

    // Update local state
    dispatch({
      type: PERSONALIZATION_ACTIONS.UPDATE_BEHAVIOR_DATA,
      payload: {
        clickPatterns: [...state.behaviorData.clickPatterns, behaviorEvent]
      }
    });

    // Send to analytics API
    axios.post('/api/analytics/track', behaviorEvent).catch(console.error);
  };

  // Generate AI recommendations
  const generateRecommendations = async (userId) => {
    try {
      const response = await axios.post('/api/personalization/recommendations', {
        userId,
        behaviorData: state.behaviorData,
        userPreferences: state.userPreferences
      });

      dispatch({
        type: PERSONALIZATION_ACTIONS.SET_RECOMMENDATIONS,
        payload: response.data
      });

      return response.data;
    } catch (error) {
      console.error('Error generating recommendations:', error);
      return null;
    }
  };

  // Update user preferences
  const updateUserPreferences = (preferences) => {
    dispatch({
      type: PERSONALIZATION_ACTIONS.SET_USER_PREFERENCES,
      payload: preferences
    });

    // Sync with backend
    axios.post('/api/personalization/preferences', preferences).catch(console.error);
  };

  // Get personalized content
  const getPersonalizedContent = async (contentType) => {
    try {
      const response = await axios.get(`/api/personalization/content/${contentType}`, {
        params: {
          userPreferences: state.userPreferences,
          behaviorData: state.behaviorData
        }
      });

      dispatch({
        type: PERSONALIZATION_ACTIONS.SET_PERSONALIZED_CONTENT,
        payload: { [contentType]: response.data }
      });

      return response.data;
    } catch (error) {
      console.error('Error fetching personalized content:', error);
      return null;
    }
  };

  // Calculate engagement score
  const calculateEngagementScore = () => {
    const { engagementMetrics, behaviorData } = state;
    const baseScore = engagementMetrics.sessionDuration * 0.3 +
                     engagementMetrics.pagesVisited * 0.2 +
                     engagementMetrics.interactionsCount * 0.3 +
                     engagementMetrics.returnVisitCount * 0.2;
    
    return Math.min(100, Math.max(0, baseScore));
  };

  // Smart notification system
  const sendSmartNotification = async (type, data) => {
    const engagementScore = calculateEngagementScore();
    const shouldSend = engagementScore > 30; // Only send to engaged users

    if (shouldSend && state.notificationPreferences[type]) {
      try {
        await axios.post('/api/notifications/send', {
          type,
          data,
          userPreferences: state.notificationPreferences
        });
      } catch (error) {
        console.error('Error sending notification:', error);
      }
    }
  };

  // Initialize session tracking
  useEffect(() => {
    const sessionId = Date.now().toString();
    sessionStorage.setItem('sessionId', sessionId);
    
    // Track session start
    trackUserBehavior('session_start', { sessionId });
    
    // Set up page visibility tracking
    const handleVisibilityChange = () => {
      if (document.hidden) {
        trackUserBehavior('page_hide', { timestamp: new Date().toISOString() });
      } else {
        trackUserBehavior('page_show', { timestamp: new Date().toISOString() });
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      trackUserBehavior('session_end', { sessionId });
    };
  }, []);

  const value = {
    state,
    dispatch,
    trackUserBehavior,
    generateRecommendations,
    updateUserPreferences,
    getPersonalizedContent,
    calculateEngagementScore,
    sendSmartNotification
  };

  return (
    <PersonalizationContext.Provider value={value}>
      {children}
    </PersonalizationContext.Provider>
  );
}

export default PersonalizationProvider;