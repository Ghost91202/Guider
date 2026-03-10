import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiAlertTriangle, FiClock, FiX } from 'react-icons/fi';
import {
  isOnActiveTrial,
  getDaysRemaining,
  getTrialStatusColor,
  getTrialStatusMessage
} from '../utils/trialChecker';

/**
 * Trial Alert - Displays trial status banner
 * Shows warning when trial is nearing expiration
 */
// @ts-ignore - user prop is dynamic from API
export default function TrialAlert({ user, onClose }) {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(true);
  // @ts-ignore
  const [daysRemaining, setDaysRemaining] = useState(null);

  useEffect(() => {
    if (user && isOnActiveTrial(user)) {
      const days = getDaysRemaining(user);
      // @ts-ignore
      setDaysRemaining(days);
    }
  }, [user]);

  if (!user || !isOnActiveTrial(user) || !visible) {
    return null;
  }

  // @ts-ignore
  const color = getTrialStatusColor(user);
  // @ts-ignore
  const statusMessage = getTrialStatusMessage(user);

  // @ts-ignore
  const colorClasses = {
    green: 'bg-green-50 border-green-200 text-green-800',
    yellow: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    red: 'bg-red-50 border-red-200 text-red-800'
  };

  // @ts-ignore
  const iconClasses = {
    green: 'text-green-600',
    yellow: 'text-yellow-600',
    red: 'text-red-600'
  };

  // @ts-ignore
  const buttonClasses = {
    green: 'bg-green-600 hover:bg-green-700 text-white',
    yellow: 'bg-yellow-600 hover:bg-yellow-700 text-white',
    red: 'bg-red-600 hover:bg-red-700 text-white'
  };

  return (
    <div className={`border-l-4 p-4 mb-4 rounded ${colorClasses[color]}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FiClock className={`w-5 h-5 ${iconClasses[color] || iconClasses.green}`} />
          <div>
            <p className="font-semibold text-sm">{statusMessage}</p>
            {daysRemaining !== null && daysRemaining > 0 && (
              <p className="text-xs opacity-75 mt-1">
                You have access to premium features during your trial period.
              </p>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          {daysRemaining !== null && daysRemaining > 0 && (
            <button
              onClick={() => navigate('/subscription')}
              className={`px-4 py-2 rounded font-medium text-sm transition ${buttonClasses[color] || buttonClasses.green}`}
            >
              Upgrade Now
            </button>
          )}
          <button
            onClick={() => {
              setVisible(false);
              onClose?.();
            }}
            className="p-1 hover:bg-opacity-50 rounded"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
