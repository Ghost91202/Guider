import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Cache for subscription status to prevent duplicate requests
let subscriptionCache = { data: null, timestamp: null };
const CACHE_TTL = 60000; // 1 minute cache

/**
 * Subscription Status Component - displays current subscription in a simple card
 * This component is used in dashboards to show current plan status with link to full plans page
 */


const SubscriptionStatus = ({ userToken, onSubscriptionChange }) => {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubscriptionStatus();
  }, []);

  const fetchSubscriptionStatus = async () => {
    try {
      // Check cache first
      const now = Date.now();
      if (subscriptionCache.data && subscriptionCache.timestamp && (now - subscriptionCache.timestamp) < CACHE_TTL) {
        setSubscription(subscriptionCache.data);
        setLoading(false);
        return;
      }

      const response = await axios.get(`${API_URL}/subscription/status`, {
        headers: { Authorization: `Bearer ${userToken}` }
      });

      // Update cache
      subscriptionCache = { data: response.data, timestamp: now };
      setSubscription(response.data);
    } catch (error) {
      console.error('Error fetching subscription status:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async () => {
    if (window.confirm('Are you sure you want to cancel your subscription?')) {
      try {
        await axios.post(
          `${API_URL}/subscription/cancel`,
          {},
          { headers: { Authorization: `Bearer ${userToken}` } }
        );
        fetchSubscriptionStatus();
        onSubscriptionChange?.();
        alert('Subscription cancelled');
      } catch (error) {
        alert(error.response?.data?.message || 'Error cancelling subscription');
      }
    }
  };

  if (loading) return <div className="text-gray-500 p-4">Loading subscription status...</div>;

  return (
    <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg shadow-md p-6">
      {/* Current Status Card */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">🎯 Your Subscription</h2>
          {subscription ? (
            <div className="space-y-1">
              <p className="text-blue-100">
                <strong>Plan:</strong> {subscription.planName || 'Free'}
              </p>
              <p className="text-blue-100">
                <strong>Status:</strong> <span className="capitalize">{subscription.status || 'Inactive'}</span>
              </p>
              {subscription?.expiryDate && (
                <p className="text-blue-100">
                  <strong>Expires:</strong> {new Date(subscription.expiryDate).toLocaleDateString()}
                </p>
              )}
            </div>
          ) : (
            <p className="text-blue-100">No active subscription</p>
          )}
        </div>
        <div className="text-right">
          {subscription?.isActive ? (
            <div className="text-center">
              <p className="text-3xl font-bold text-yellow-300">{subscription.price || 'Free'}</p>
              <p className="text-blue-100 text-sm">per month</p>
              <button
                onClick={handleCancel}
                className="mt-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded font-semibold transition text-sm"
              >
                Cancel
              </button>
            </div>
          ) : (
            <a
              href="/subscription"
              className="inline-block px-6 py-3 bg-yellow-400 hover:bg-yellow-300 text-blue-900 font-bold rounded-lg transition"
            >
              View Plans →
            </a>
          )}
        </div>
      </div>

      {/* Features */}
      {subscription?.features?.length > 0 && (
        <div className="mt-6 pt-6 border-t border-blue-400">
          <h3 className="text-lg font-bold mb-3">✨ Your Features</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {subscription.features.slice(0, 4).map((feature, idx) => (
              <div key={idx} className="flex items-center gap-2 text-blue-100">
                <span>✓</span>
                <span className="text-sm">{feature}</span>
              </div>
            ))}
            {subscription.features.length > 4 && (
              <p className="text-blue-100 text-sm italic">+{subscription.features.length - 4} more features</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * Feature Gating UI Component - show upgrade prompt for non-premium users
 */
const FeatureLockedMessage = ({ requiredPlan, featureName, onUpgrade }) => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-lg p-6 text-center">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">🔒 Premium Feature</h3>
      <p className="text-gray-700 mb-4">
        <strong>{featureName}</strong> is available on <strong>{requiredPlan.toUpperCase()}</strong> plan
      </p>
      <p className="text-gray-600 mb-4">
        Unlock powerful tools to enhance your job search or hiring process
      </p>
      <button
        onClick={onUpgrade}
        className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold rounded-lg hover:shadow-lg transition"
      >
        Upgrade Now
      </button>
    </div>
  );
};

/**
 * Notifications Component - display user notifications
 */
const NotificationsCenter = ({ userToken }) => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchUnreadCount, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, [page]);

  const fetchNotifications = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/notifications?page=${page}&limit=15`,
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      setNotifications(response.data.notifications);
      setUnreadCount(response.data.unreadCount);
      setTotalPages(response.data.pages);
    } catch (error) {
      console.error('Error fetching notifications:', error);
    }
  };

  const fetchUnreadCount = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/notifications/count`,
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      setUnreadCount(response.data.unreadCount);
    } catch (error) {
      console.error('Error fetching unread count:', error);
    }
  };

  const markAsRead = async (notificationId) => {
    try {
      await axios.patch(
        `${API_URL}/notifications/${notificationId}/read`,
        {},
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      fetchNotifications();
    } catch (error) {
      console.error('Error marking notification as read:', error);
    }
  };

  const deleteNotification = async (notificationId) => {
    try {
      await axios.delete(
        `${API_URL}/notifications/${notificationId}`,
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      fetchNotifications();
    } catch (error) {
      console.error('Error deleting notification:', error);
    }
  };

  const getNotificationIcon = (type) => {
    const icons = {
      profile_view: '👁️',
      job_recommendation: '🎯',
      job_invitation: '📧',
      recruiter_message: '💬',
      application_status: '📋',
      interview_scheduled: '📅',
      offer_received: '🎉',
      boost_activation: '⚡',
      subscription_expiring: '⏰'
    };
    return icons[type] || '📬';
  };

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="p-6 border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">🔔 Notifications</h2>
        {unreadCount > 0 && (
          <span className="bg-red-500 text-white px-3 py-1 rounded-full font-semibold">
            {unreadCount}
          </span>
        )}
      </div>

      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No notifications yet. Stay tuned!
          </div>
        ) : (
          <div className="divide-y divide-gray-200">
            {notifications.map((notif) => (
              <div
                key={notif._id}
                className={`p-4 hover:bg-gray-50 transition cursor-pointer ${
                  !notif.isRead ? 'bg-blue-50' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <span className="text-2xl">{getNotificationIcon(notif.type)}</span>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-800">{notif.title}</p>
                      <p className="text-sm text-gray-600 mt-1">{notif.message}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        {new Date(notif.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-2">
                    {!notif.isRead && (
                      <button
                        onClick={() => markAsRead(notif._id)}
                        className="text-xs text-blue-500 hover:underline"
                      >
                        Mark read
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notif._id)}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="p-4 border-t border-gray-200 flex justify-center gap-2">
          <button
            onClick={() => setPage(Math.max(1, page - 1))}
            disabled={page === 1}
            className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-3 py-1">{page} of {totalPages}</span>
          <button
            onClick={() => setPage(Math.min(totalPages, page + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export { FeatureLockedMessage, NotificationsCenter };
export default SubscriptionStatus;
