// @ts-nocheck
import { useEffect } from 'react';
import axios from 'axios';

/**
 * useTrialNotifications - Checks for trial expiration notifications
 * Runs periodically to check if user needs to be notified about trial expiration
 */
export function useTrialNotifications(user, token, navigate) {
  useEffect(() => {
    if (!user || user.subscriptionPlan !== 'trial' || !token) {
      return;
    }

    // Check notifications immediately on mount
    checkTrialNotifications();

    // Check every 60 minutes (3600000ms)
    const interval = setInterval(checkTrialNotifications, 3600000);

    return () => clearInterval(interval);
  }, [user, token, navigate]);

  async function checkTrialNotifications() {
    try {
      const response = await axios.post(
        'http://localhost:5000/api/trial/check-notifications',
        {},
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );

      if (response.data.notification) {
        // Handle notification
        handleTrialNotification(response.data.notification);
      }
    } catch (error) {
      console.warn('Error checking trial notifications:', error.message);
      // Silently fail - don't interrupt user experience
    }
  }

  function handleTrialNotification(notification) {
    const { type, message } = notification;

    if (type === 'expired') {
      // Redirect to subscription page using React Router
      navigate('/subscription');
      return;
    }

    // Show browser notification if allowed
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification('Trial Expiration Notice', {
        body: message,
        icon: '/logo.png'
      });
    }

    // Log notification (can be used for in-app notifications)
    console.log(`Trial notification (${type}):`, message);
  }
}

/**
 * Request notification permission from user
 */
export function requestNotificationPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
}
