import React, { useState, useEffect } from 'react';
import { usePersonalization } from './PersonalizationEngine';
import axios from 'axios';

export class LoyaltyGamificationSystem {
  constructor() {
    this.pointsMultiplier = 1;
    this.streakBonus = 0;
    this.levelThresholds = [0, 100, 250, 500, 1000, 2000, 5000, 10000];
    this.badgeCategories = {
      shopping: ['first_purchase', 'big_spender', 'loyal_customer', 'trend_setter'],
      engagement: ['daily_visitor', 'review_writer', 'social_sharer', 'style_expert'],
      community: ['helpful_reviewer', 'style_influencer', 'referral_master', 'brand_ambassador']
    };
  }

  // Calculate points for different actions
  calculatePoints(action, userData = {}) {
    const basePoints = {
      purchase: 50,
      review: 25,
      share: 10,
      daily_visit: 5,
      referral: 100,
      profile_completion: 50,
      style_quiz: 30,
      feedback: 15,
      social_media_share: 20,
      photo_upload: 25,
      wishlist_add: 5,
      cart_completion: 10
    };

    let points = basePoints[action] || 0;
    
    // Apply multipliers
    points *= this.pointsMultiplier;
    
    // Apply streak bonus
    if (this.streakBonus > 0) {
      points += Math.floor(points * (this.streakBonus * 0.1));
    }

    // Special bonuses
    if (action === 'purchase' && userData.orderValue > 100) {
      points += Math.floor(userData.orderValue * 0.1); // 10% bonus for orders over $100
    }

    return Math.floor(points);
  }

  // Award points for user action
  async awardPoints(userId, action, userData = {}) {
    const points = this.calculatePoints(action, userData);
    
    try {
      const response = await axios.post('/api/loyalty/award-points', {
        userId,
        action,
        points,
        userData,
        timestamp: new Date().toISOString()
      });

      return response.data;
    } catch (error) {
      console.error('Error awarding points:', error);
      return null;
    }
  }

  // Check and award badges
  async checkAndAwardBadges(userId, userStats) {
    const badges = [];

    // Shopping badges
    if (userStats.totalPurchases === 1) {
      badges.push('first_purchase');
    }
    if (userStats.totalSpent > 500) {
      badges.push('big_spender');
    }
    if (userStats.totalPurchases > 10) {
      badges.push('loyal_customer');
    }

    // Engagement badges
    if (userStats.consecutiveVisits >= 7) {
      badges.push('daily_visitor');
    }
    if (userStats.totalReviews > 5) {
      badges.push('review_writer');
    }
    if (userStats.socialShares > 10) {
      badges.push('social_sharer');
    }

    // Community badges
    if (userStats.helpfulReviews > 3) {
      badges.push('helpful_reviewer');
    }
    if (userStats.referrals > 5) {
      badges.push('referral_master');
    }

    if (badges.length > 0) {
      try {
        await axios.post('/api/loyalty/award-badges', {
          userId,
          badges,
          timestamp: new Date().toISOString()
        });
      } catch (error) {
        console.error('Error awarding badges:', error);
      }
    }

    return badges;
  }

  // Calculate user level
  calculateLevel(totalPoints) {
    for (let i = this.levelThresholds.length - 1; i >= 0; i--) {
      if (totalPoints >= this.levelThresholds[i]) {
        return i;
      }
    }
    return 0;
  }

  // Get level progress
  getLevelProgress(totalPoints) {
    const currentLevel = this.calculateLevel(totalPoints);
    const currentLevelPoints = this.levelThresholds[currentLevel];
    const nextLevelPoints = this.levelThresholds[currentLevel + 1] || currentLevelPoints;
    
    const progress = nextLevelPoints > currentLevelPoints 
      ? ((totalPoints - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100
      : 100;

    return {
      currentLevel,
      progress: Math.min(100, Math.max(0, progress)),
      pointsToNextLevel: nextLevelPoints - totalPoints
    };
  }

  // Generate personalized rewards
  async generatePersonalizedRewards(userId, userPreferences, userStats) {
    try {
      const response = await axios.post('/api/loyalty/personalized-rewards', {
        userId,
        preferences: userPreferences,
        stats: userStats,
        algorithm: 'preference_based_rewards'
      });

      return response.data.rewards;
    } catch (error) {
      console.error('Error generating personalized rewards:', error);
      return [];
    }
  }

  // Update streak information
  async updateStreak(userId, action) {
    try {
      const response = await axios.post('/api/loyalty/update-streak', {
        userId,
        action,
        timestamp: new Date().toISOString()
      });

      this.streakBonus = response.data.streakBonus || 0;
      return response.data;
    } catch (error) {
      console.error('Error updating streak:', error);
      return null;
    }
  }
}

// React Hook for using the loyalty system
export function useLoyaltyGamification() {
  const [loyaltySystem] = useState(() => new LoyaltyGamificationSystem());
  const [userStats, setUserStats] = useState({
    totalPoints: 0,
    currentLevel: 0,
    badges: [],
    streak: 0,
    rewards: []
  });
  const [loading, setLoading] = useState(false);
  const { state, trackUserBehavior } = usePersonalization();

  // Load user loyalty data
  const loadUserLoyaltyData = async (userId) => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/loyalty/user/${userId}`);
      setUserStats(response.data);
    } catch (error) {
      console.error('Error loading loyalty data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Award points for action
  const awardPointsForAction = async (action, userData = {}) => {
    const result = await loyaltySystem.awardPoints(userStats.userId, action, userData);
    if (result) {
      setUserStats(prev => ({
        ...prev,
        totalPoints: prev.totalPoints + result.pointsAwarded
      }));
      trackUserBehavior('points_awarded', { action, points: result.pointsAwarded });
    }
    return result;
  };

  // Check for new badges
  const checkForBadges = async () => {
    const newBadges = await loyaltySystem.checkAndAwardBadges(userStats.userId, userStats);
    if (newBadges.length > 0) {
      setUserStats(prev => ({
        ...prev,
        badges: [...prev.badges, ...newBadges]
      }));
      trackUserBehavior('badges_earned', { badges: newBadges });
    }
    return newBadges;
  };

  return {
    loyaltySystem,
    userStats,
    loading,
    loadUserLoyaltyData,
    awardPointsForAction,
    checkForBadges
  };
}

// Loyalty Dashboard Component
export function LoyaltyDashboard({ userId }) {
  const { userStats, loading, loadUserLoyaltyData } = useLoyaltyGamification();
  const { loyaltySystem } = useLoyaltyGamification();
  const [rewards, setRewards] = useState([]);

  useEffect(() => {
    if (userId) {
      loadUserLoyaltyData(userId);
    }
  }, [userId]);

  useEffect(() => {
    if (userStats.userId) {
      loadPersonalizedRewards();
    }
  }, [userStats]);

  const loadPersonalizedRewards = async () => {
    try {
      const personalizedRewards = await loyaltySystem.generatePersonalizedRewards(
        userStats.userId,
        userStats.preferences,
        userStats
      );
      setRewards(personalizedRewards);
    } catch (error) {
      console.error('Error loading personalized rewards:', error);
    }
  };

  const levelProgress = loyaltySystem.getLevelProgress(userStats.totalPoints);

  if (loading) {
    return <div className="loyalty-loading">Loading your rewards...</div>;
  }

  return (
    <div className="loyalty-dashboard">
      <div className="loyalty-header">
        <h2>Your Rewards & Achievements</h2>
        <div className="points-display">
          <span className="points-label">Total Points:</span>
          <span className="points-value">{userStats.totalPoints}</span>
        </div>
      </div>

      <div className="loyalty-grid">
        <div className="level-progress">
          <h3>Level {levelProgress.currentLevel}</h3>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${levelProgress.progress}%` }}
            ></div>
          </div>
          <p>{levelProgress.pointsToNextLevel} points to next level</p>
        </div>

        <div className="streak-info">
          <h3>Current Streak</h3>
          <div className="streak-display">
            <span className="streak-count">{userStats.streak}</span>
            <span className="streak-label">days</span>
          </div>
          <p>Keep it up for bonus points!</p>
        </div>

        <div className="badges-section">
          <h3>Your Badges</h3>
          <div className="badges-grid">
            {userStats.badges.map(badge => (
              <div key={badge} className="badge-item">
                <div className="badge-icon">🏆</div>
                <span className="badge-name">{badge.replace('_', ' ')}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rewards-section">
          <h3>Available Rewards</h3>
          <div className="rewards-grid">
            {rewards.map(reward => (
              <div key={reward.id} className="reward-item">
                <h4>{reward.title}</h4>
                <p>{reward.description}</p>
                <div className="reward-cost">
                  <span className="cost-label">Cost:</span>
                  <span className="cost-value">{reward.pointsCost} points</span>
                </div>
                <button 
                  className="redeem-btn"
                  disabled={userStats.totalPoints < reward.pointsCost}
                >
                  Redeem
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Achievement Popup Component
export function AchievementPopup({ achievement, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 5000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="achievement-popup">
      <div className="achievement-content">
        <div className="achievement-icon">🎉</div>
        <h3>Congratulations!</h3>
        <p>You've earned the "{achievement.title}" badge!</p>
        <p className="achievement-description">{achievement.description}</p>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
    </div>
  );
}

// Points History Component
export function PointsHistory({ userId }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadPointsHistory();
  }, [userId]);

  const loadPointsHistory = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`/api/loyalty/points-history/${userId}`);
      setHistory(response.data.history);
    } catch (error) {
      console.error('Error loading points history:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div>Loading points history...</div>;
  }

  return (
    <div className="points-history">
      <h3>Points History</h3>
      <div className="history-list">
        {history.map(entry => (
          <div key={entry.id} className="history-item">
            <div className="history-action">
              <span className="action-name">{entry.action}</span>
              <span className="action-date">
                {new Date(entry.timestamp).toLocaleDateString()}
              </span>
            </div>
            <div className="history-points">
              <span className={`points-change ${entry.points > 0 ? 'positive' : 'negative'}`}>
                {entry.points > 0 ? '+' : ''}{entry.points}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LoyaltyGamificationSystem;