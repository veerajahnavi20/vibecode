import React, { useState, useEffect, useRef } from 'react';
import { usePersonalization } from './PersonalizationEngine';
import axios from 'axios';

export class SmartNotificationSystem {
  constructor() {
    this.notificationQueue = [];
    this.userPreferences = {};
    this.engagementScore = 0;
    this.lastNotificationTime = null;
    this.notificationFrequency = {
      high: { min: 2, max: 4 }, // High engagement users
      medium: { min: 1, max: 2 }, // Medium engagement users
      low: { min: 0, max: 1 } // Low engagement users
    };
  }

  // Determine if user should receive notification based on engagement
  shouldSendNotification(notificationType) {
    const now = new Date();
    const timeSinceLastNotification = this.lastNotificationTime 
      ? now - this.lastNotificationTime 
      : Infinity;

    const frequency = this.getNotificationFrequency();
    const minInterval = frequency.min * 60 * 60 * 1000; // Convert hours to milliseconds

    return timeSinceLastNotification >= minInterval;
  }

  // Get notification frequency based on engagement score
  getNotificationFrequency() {
    if (this.engagementScore > 70) return this.notificationFrequency.high;
    if (this.engagementScore > 40) return this.notificationFrequency.medium;
    return this.notificationFrequency.low;
  }

  // Generate personalized notification content
  generatePersonalizedContent(notificationType, userData) {
    const templates = {
      abandoned_cart: {
        title: "Don't forget your items!",
        message: `Hi ${userData.name}, you have ${userData.cartItems} items waiting in your cart. Complete your order to get your personalized style!`,
        cta: "Complete Order",
        urgency: "medium"
      },
      new_arrivals: {
        title: "New arrivals just for you!",
        message: `We've added ${userData.newItems} new items that match your style preferences. Check them out!`,
        cta: "Shop New Arrivals",
        urgency: "low"
      },
      delivery_reminder: {
        title: "Your crate is on its way!",
        message: `Your personalized crate with ${userData.itemCount} items will arrive on ${userData.deliveryDate}. Track your delivery!`,
        cta: "Track Delivery",
        urgency: "high"
      },
      personalized_offer: {
        title: "Special offer just for you!",
        message: `As a valued customer, enjoy ${userData.discount}% off your next order. This offer is personalized based on your preferences!`,
        cta: "Claim Offer",
        urgency: "high"
      },
      reorder_reminder: {
        title: "Time for your next crate?",
        message: `It's been ${userData.daysSinceLastOrder} days since your last order. Don't miss out on fresh styles!`,
        cta: "Order Now",
        urgency: "medium"
      },
      style_insight: {
        title: "New style insight for you!",
        message: `Based on your preferences, we think you'll love ${userData.trendingStyle}. Discover similar items!`,
        cta: "Explore Style",
        urgency: "low"
      }
    };

    return templates[notificationType] || templates.new_arrivals;
  }

  // Send notification through multiple channels
  async sendNotification(notificationType, userData) {
    if (!this.shouldSendNotification(notificationType)) {
      return false;
    }

    const content = this.generatePersonalizedContent(notificationType, userData);
    const notification = {
      type: notificationType,
      content,
      userData,
      timestamp: new Date().toISOString(),
      engagementScore: this.engagementScore
    };

    try {
      // Send to backend for processing
      await axios.post('/api/notifications/send', notification);
      
      // Update last notification time
      this.lastNotificationTime = new Date();
      
      // Add to queue for UI display
      this.notificationQueue.push(notification);
      
      return true;
    } catch (error) {
      console.error('Error sending notification:', error);
      return false;
    }
  }

  // Trigger notifications based on user behavior
  async triggerBehavioralNotifications(userBehavior) {
    const notifications = [];

    // Abandoned cart notification
    if (userBehavior.cartItems && userBehavior.cartItems.length > 0) {
      const timeSinceCartUpdate = Date.now() - userBehavior.lastCartUpdate;
      if (timeSinceCartUpdate > 24 * 60 * 60 * 1000) { // 24 hours
        notifications.push({
          type: 'abandoned_cart',
          userData: {
            name: userBehavior.name,
            cartItems: userBehavior.cartItems.length
          }
        });
      }
    }

    // Reorder reminder
    if (userBehavior.lastOrderDate) {
      const daysSinceLastOrder = (Date.now() - userBehavior.lastOrderDate) / (24 * 60 * 60 * 1000);
      if (daysSinceLastOrder > 30) { // 30 days
        notifications.push({
          type: 'reorder_reminder',
          userData: {
            daysSinceLastOrder: Math.floor(daysSinceLastOrder)
          }
        });
      }
    }

    // New arrivals for user's style
    if (userBehavior.stylePreferences && userBehavior.newArrivalsCount > 0) {
      notifications.push({
        type: 'new_arrivals',
        userData: {
          newItems: userBehavior.newArrivalsCount
        }
      });
    }

    return notifications;
  }
}

// React Hook for using the notification system
export function useSmartNotifications() {
  const [notificationSystem] = useState(() => new SmartNotificationSystem());
  const [notifications, setNotifications] = useState([]);
  const [permission, setPermission] = useState('default');
  const { state, calculateEngagementScore } = usePersonalization();

  // Request notification permission
  const requestPermission = async () => {
    if ('Notification' in window) {
      const result = await Notification.requestPermission();
      setPermission(result);
      return result;
    }
    return 'denied';
  };

  // Send browser notification
  const sendBrowserNotification = (title, options) => {
    if (permission === 'granted' && 'Notification' in window) {
      new Notification(title, options);
    }
  };

  // Process notification queue
  const processNotificationQueue = async () => {
    if (notificationSystem.notificationQueue.length > 0) {
      const notification = notificationSystem.notificationQueue.shift();
      
      // Send browser notification
      sendBrowserNotification(notification.content.title, {
        body: notification.content.message,
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        tag: notification.type,
        requireInteraction: notification.content.urgency === 'high'
      });

      // Update local state
      setNotifications(prev => [...prev, notification]);
    }
  };

  // Update notification system with current user data
  useEffect(() => {
    notificationSystem.userPreferences = state.userPreferences;
    notificationSystem.engagementScore = calculateEngagementScore();
  }, [state.userPreferences, calculateEngagementScore]);

  // Process queue periodically
  useEffect(() => {
    const interval = setInterval(processNotificationQueue, 5000);
    return () => clearInterval(interval);
  }, []);

  return {
    notificationSystem,
    notifications,
    permission,
    requestPermission,
    sendBrowserNotification
  };
}

// Notification Display Component
export function NotificationDisplay({ notifications, onDismiss, onAction }) {
  return (
    <div className="notification-container">
      {notifications.map((notification, index) => (
        <div 
          key={`${notification.type}-${index}`}
          className={`notification-item ${notification.content.urgency}`}
        >
          <div className="notification-header">
            <h4>{notification.content.title}</h4>
            <button 
              className="dismiss-btn"
              onClick={() => onDismiss(index)}
            >
              ×
            </button>
          </div>
          <p className="notification-message">{notification.content.message}</p>
          <div className="notification-actions">
            <button 
              className="action-btn primary"
              onClick={() => onAction(notification)}
            >
              {notification.content.cta}
            </button>
            <button 
              className="action-btn secondary"
              onClick={() => onDismiss(index)}
            >
              Dismiss
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// Notification Settings Component
export function NotificationSettings({ userPreferences, onUpdatePreferences }) {
  const [settings, setSettings] = useState({
    email: userPreferences.email || true,
    push: userPreferences.push || true,
    sms: userPreferences.sms || false,
    frequency: userPreferences.frequency || 'weekly',
    types: userPreferences.notificationTypes || {
      abandoned_cart: true,
      new_arrivals: true,
      delivery_reminder: true,
      personalized_offer: true,
      reorder_reminder: true,
      style_insight: true
    }
  });

  const handleSettingChange = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    onUpdatePreferences(newSettings);
  };

  const handleTypeChange = (type, enabled) => {
    const newTypes = { ...settings.types, [type]: enabled };
    const newSettings = { ...settings, types: newTypes };
    setSettings(newSettings);
    onUpdatePreferences(newSettings);
  };

  return (
    <div className="notification-settings">
      <h3>Notification Preferences</h3>
      
      <div className="settings-section">
        <h4>Channels</h4>
        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={settings.email}
              onChange={(e) => handleSettingChange('email', e.target.checked)}
            />
            Email Notifications
          </label>
        </div>
        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={settings.push}
              onChange={(e) => handleSettingChange('push', e.target.checked)}
            />
            Push Notifications
          </label>
        </div>
        <div className="setting-item">
          <label>
            <input
              type="checkbox"
              checked={settings.sms}
              onChange={(e) => handleSettingChange('sms', e.target.checked)}
            />
            SMS Notifications
          </label>
        </div>
      </div>

      <div className="settings-section">
        <h4>Frequency</h4>
        <select
          value={settings.frequency}
          onChange={(e) => handleSettingChange('frequency', e.target.value)}
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div className="settings-section">
        <h4>Notification Types</h4>
        {Object.entries(settings.types).map(([type, enabled]) => (
          <div key={type} className="setting-item">
            <label>
              <input
                type="checkbox"
                checked={enabled}
                onChange={(e) => handleTypeChange(type, e.target.checked)}
              />
              {type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SmartNotificationSystem;