import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import { trackUserBehavior, analyzeDropOffPoints } from './analyticsActions';

class UserBehaviorTracker {
  constructor() {
    this.events = [];
    this.sessionStart = Date.now();
    this.currentPage = window.location.pathname;
    this.userId = this.generateUserId();
    this.setupTracking();
  }

  generateUserId() {
    return 'user_' + Math.random().toString(36).substr(2, 9);
  }

  setupTracking() {
    // Track page views
    this.trackPageView();
    
    // Track scroll depth
    this.trackScrollDepth();
    
    // Track time on page
    this.trackTimeOnPage();
    
    // Track clicks and interactions
    this.trackInteractions();
    
    // Track form interactions
    this.trackFormInteractions();
    
    // Track exit intent
    this.trackExitIntent();
  }

  trackPageView() {
    const pageData = {
      type: 'pageview',
      url: window.location.href,
      title: document.title,
      timestamp: Date.now(),
      referrer: document.referrer
    };
    this.events.push(pageData);
    this.sendToAnalytics(pageData);
  }

  trackScrollDepth() {
    let maxScroll = 0;
    window.addEventListener('scroll', () => {
      const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
      if (scrollPercent > maxScroll) {
        maxScroll = scrollPercent;
        if (scrollPercent % 25 === 0) { // Track at 25%, 50%, 75%, 100%
          this.events.push({
            type: 'scroll',
            depth: scrollPercent,
            timestamp: Date.now()
          });
        }
      }
    });
  }

  trackTimeOnPage() {
    setInterval(() => {
      const timeOnPage = Date.now() - this.sessionStart;
      this.events.push({
        type: 'time_on_page',
        duration: timeOnPage,
        timestamp: Date.now()
      });
    }, 30000); // Track every 30 seconds
  }

  trackInteractions() {
    document.addEventListener('click', (e) => {
      const target = e.target.closest('[data-track]') || e.target;
      if (target.dataset.track) {
        this.events.push({
          type: 'interaction',
          element: target.dataset.track,
          action: 'click',
          timestamp: Date.now()
        });
      }
    });
  }

  trackFormInteractions() {
    document.addEventListener('focus', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        this.events.push({
          type: 'form_interaction',
          action: 'focus',
          field: e.target.name || e.target.id,
          timestamp: Date.now()
        });
      }
    });

    document.addEventListener('blur', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') {
        this.events.push({
          type: 'form_interaction',
          action: 'blur',
          field: e.target.name || e.target.id,
          timestamp: Date.now()
        });
      }
    });
  }

  trackExitIntent() {
    document.addEventListener('mouseleave', (e) => {
      if (e.clientY <= 0) {
        this.events.push({
          type: 'exit_intent',
          timestamp: Date.now()
        });
      }
    });
  }

  sendToAnalytics(data) {
    // Send to your analytics service
    console.log('Analytics data:', data);
    // In production, send to your analytics endpoint
    // fetch('/api/analytics', { method: 'POST', body: JSON.stringify(data) });
  }

  getDropOffAnalysis() {
    const pageViews = this.events.filter(e => e.type === 'pageview');
    const exitIntents = this.events.filter(e => e.type === 'exit_intent');
    const scrollEvents = this.events.filter(e => e.type === 'scroll');
    
    return {
      totalPageViews: pageViews.length,
      exitIntents: exitIntents.length,
      averageScrollDepth: scrollEvents.length > 0 
        ? scrollEvents.reduce((sum, e) => sum + e.depth, 0) / scrollEvents.length 
        : 0,
      dropOffRate: exitIntents.length / pageViews.length * 100,
      sessionDuration: Date.now() - this.sessionStart
    };
  }
}

// React component for analytics dashboard
const AnalyticsDashboard = ({ analyticsData, fetchAnalytics }) => {
  const [tracker, setTracker] = useState(null);
  const [dropOffAnalysis, setDropOffAnalysis] = useState(null);

  useEffect(() => {
    const newTracker = new UserBehaviorTracker();
    setTracker(newTracker);
    
    // Get initial analysis
    const analysis = newTracker.getDropOffAnalysis();
    setDropOffAnalysis(analysis);
  }, []);

  const getDropOffRecommendations = (analysis) => {
    const recommendations = [];
    
    if (analysis.dropOffRate > 50) {
      recommendations.push({
        priority: 'high',
        issue: 'High drop-off rate detected',
        suggestion: 'Review page load times, improve content relevance, and add exit-intent popups'
      });
    }
    
    if (analysis.averageScrollDepth < 50) {
      recommendations.push({
        priority: 'medium',
        issue: 'Low scroll depth',
        suggestion: 'Improve content hierarchy, add engaging visuals, and optimize above-the-fold content'
      });
    }
    
    if (analysis.sessionDuration < 60000) { // Less than 1 minute
      recommendations.push({
        priority: 'high',
        issue: 'Short session duration',
        suggestion: 'Add interactive elements, improve navigation, and create compelling CTAs'
      });
    }
    
    return recommendations;
  };

  return (
    <div className="analytics-dashboard">
      <h2>User Behavior Analytics</h2>
      
      {dropOffAnalysis && (
        <div className="analytics-metrics">
          <div className="metric-card">
            <h3>Drop-off Rate</h3>
            <div className="metric-value">{dropOffAnalysis.dropOffRate.toFixed(1)}%</div>
            <div className="metric-description">
              {dropOffAnalysis.dropOffRate > 50 ? '⚠️ High drop-off detected' : '✅ Good retention'}
            </div>
          </div>
          
          <div className="metric-card">
            <h3>Average Scroll Depth</h3>
            <div className="metric-value">{dropOffAnalysis.averageScrollDepth.toFixed(0)}%</div>
            <div className="metric-description">
              {dropOffAnalysis.averageScrollDepth < 50 ? '⚠️ Low engagement' : '✅ Good engagement'}
            </div>
          </div>
          
          <div className="metric-card">
            <h3>Session Duration</h3>
            <div className="metric-value">{Math.round(dropOffAnalysis.sessionDuration / 1000)}s</div>
            <div className="metric-description">
              {dropOffAnalysis.sessionDuration < 60000 ? '⚠️ Short sessions' : '✅ Good session length'}
            </div>
          </div>
        </div>
      )}
      
      {dropOffAnalysis && (
        <div className="recommendations">
          <h3>Actionable Recommendations</h3>
          {getDropOffRecommendations(dropOffAnalysis).map((rec, index) => (
            <div key={index} className={`recommendation ${rec.priority}`}>
              <div className="recommendation-header">
                <span className={`priority-badge ${rec.priority}`}>
                  {rec.priority.toUpperCase()}
                </span>
                <span className="issue">{rec.issue}</span>
              </div>
              <p className="suggestion">{rec.suggestion}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default connect(
  state => ({ analyticsData: state.analytics }),
  { fetchAnalytics }
)(AnalyticsDashboard);

export { UserBehaviorTracker };