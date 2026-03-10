import React, { useState, useEffect } from 'react';
import { FiX, FiBriefcase, FiTrendingUp, FiCheck } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import axios from 'axios';

export default function JobMatchNotifications({ userId }) {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;

    const fetchNotifications = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(
          'http://localhost:5000/api/notifications/job-match',
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setNotifications(response.data.notifications || []);
      } catch (err) {
        console.error('Failed to fetch notifications:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNotifications();

    // Refresh notifications every 5 minutes
    const interval = setInterval(fetchNotifications, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [userId]);

  const handleDismiss = (notificationId) => {
    setNotifications((prev) => prev.filter((n) => n._id !== notificationId));

    // Mark as read in backend
    axios.patch(
      `http://localhost:5000/api/notifications/${notificationId}/read`,
      {},
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } }
    ).catch(err => console.error('Error marking notification as read:', err));
  };

  if (loading) {
    return null;
  }

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 space-y-4 max-w-md">
      {notifications.map((notification) => (
        <div
          key={notification._id}
          className={`bg-white border rounded-lg shadow-lg p-4 transform transition-all duration-300 ${
            notification.type === 'high_match'
              ? 'border-green-200 bg-gradient-to-br from-white to-green-50'
              : 'border-cyan-200 bg-gradient-to-br from-white to-blue-50'
          }`}
        >
          <div className="flex items-start gap-3">
            {/* Icon */}
            <div
              className={`flex-shrink-0 p-2 rounded-lg ${
                notification.type === 'high_match'
                  ? 'bg-green-100 text-green-600'
                  : 'bg-cyan-100 text-cyan-600'
              }`}
            >
              {notification.type === 'high_match' ? (
                <FiTrendingUp className="text-lg" />
              ) : (
                <FiCheck className="text-lg" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-slate-900 text-sm">
                {notification.type === 'high_match'
                  ? 'High Match Job Found'
                  : 'Application Submitted'}
              </h3>

              {notification.jobTitle && (
                <p className="text-sm text-slate-700 mt-1 line-clamp-2">
                  {notification.jobTitle}
                  {notification.matchScore && (
                    <span className="ml-2 font-bold text-green-600">
                      {notification.matchScore}% match
                    </span>
                  )}
                </p>
              )}

              {notification.message && (
                <p className="text-xs text-slate-600 mt-1">{notification.message}</p>
              )}

              {/* Action Link */}
              {notification.jobId && (
                <Link
                  to={`/job/${notification.jobId}`}
                  className="text-xs font-medium text-cyan-600 hover:text-cyan-700 inline-block mt-2"
                >
                  View Job →
                </Link>
              )}
            </div>

            {/* Dismiss Button */}
            <button
              onClick={() => handleDismiss(notification._id)}
              className="flex-shrink-0 text-slate-400 hover:text-slate-600 transition"
            >
              <FiX className="text-lg" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
