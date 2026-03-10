import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [subscription, setSubscription] = useState(null);
  const [trialStatus, setTrialStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem('token');

  // Fetch user profile and subscription on mount
  useEffect(() => {
    if (token) {
      Promise.all([
        fetchUserProfile(),
        fetchSubscription(),
        fetchTrialStatus()
      ]).finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [token]);

  const fetchUserProfile = async () => {
    try {
      const res = await axios.get('/api/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUser(res.data);
      localStorage.setItem('user', JSON.stringify(res.data));
      return res.data;
    } catch (err) {
      console.error('Error fetching user profile:', err);
    }
  };

  const fetchSubscription = async () => {
    try {
      const res = await axios.get('/api/subscription/status', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSubscription(res.data);
      return res.data;
    } catch (err) {
      console.error('Error fetching subscription:', err);
    }
  };

  const fetchTrialStatus = async () => {
    try {
      const res = await axios.get('/api/trial/status', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTrialStatus(res.data);
      return res.data;
    } catch (err) {
      console.error('Error fetching trial status:', err);
    }
  };

  const activateTrial = async () => {
    try {
      const res = await axios.post('/api/trial/activate', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTrialStatus(res.data.trialStatus);
      // Refetch subscription to update subscription plan
      await fetchSubscription();
      return res.data;
    } catch (err) {
      console.error('Error activating trial:', err);
      throw err;
    }
  };

  // Check if user has premium access (pro, enterprise, or trial)
  const hasPremiumAccess = () => {
    if (!user) return false;
    return (
      user.subscriptionPlan === 'pro' ||
      user.subscriptionPlan === 'enterprise' ||
      user.subscriptionPlan === 'trial'
    );
  };

  // Refresh user data
  const refreshUser = async () => {
    return Promise.all([
      fetchUserProfile(),
      fetchSubscription(),
      fetchTrialStatus()
    ]);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setSubscription(null);
    setTrialStatus(null);
  };

  const value = {
    user,
    subscription,
    trialStatus,
    loading,
    hasPremiumAccess,
    activateTrial,
    refreshUser,
    fetchUserProfile,
    fetchSubscription,
    fetchTrialStatus,
    logout
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

// Hook to use user context
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within UserProvider');
  }
  return context;
};
