// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiTrendingUp, FiCalendar, FiAward } from 'react-icons/fi';
import {
  isOnActiveTrial,
  getDaysRemaining,
  getTrialProgress,
  getTrialStatusColor
} from '../utils/trialChecker';

/**
 * Trial Status Card - Shows detailed trial information
 * Displays progress bar and trial details
 */
// @ts-ignore - user prop is dynamic from API
export default function TrialStatusCard({ user }) {
  const navigate = useNavigate();
  // @ts-ignore
  const [trialInfo, setTrialInfo] = useState(null);

  useEffect(() => {
    if (user && isOnActiveTrial(user)) {
      const daysRemaining = getDaysRemaining(user);
      const progress = getTrialProgress(user);

      // @ts-ignore
      setTrialInfo({
        daysRemaining,
        progress,
        // @ts-ignore
        startDate: user.trialStartDate,
        // @ts-ignore
        expiryDate: user.trialExpiryDate
      });
    }
  }, [user]);

  if (!trialInfo) {
    return null;
  }

  const color = getTrialStatusColor(user);
  const progressColor = {
    green: 'bg-green-500',
    yellow: 'bg-yellow-500',
    red: 'bg-red-500'
  }[color];

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-6 border border-cyan-100">
      <div className="flex items-center gap-2 mb-4">
        <FiAward className="w-5 h-5 text-cyan-600" />
        <h3 className="font-bold text-lg text-slate-900">Premium Trial</h3>
      </div>

      <div className="space-y-4">
        {/* Progress Bar */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-slate-700">Trial Progress</span>
            <span className="text-sm font-bold text-slate-900">{trialInfo.progress}%</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ${progressColor}`}
              style={{ width: `${trialInfo.progress}%` }}
            />
          </div>
        </div>

        {/* Days Remaining */}
        <div className="bg-white rounded p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <FiCalendar className="w-4 h-4 text-slate-600" />
              <span className="text-sm text-slate-600">Days Remaining</span>
            </div>
            <span className="font-bold text-lg text-slate-900">
              {trialInfo.daysRemaining}
            </span>
          </div>
        </div>

        {/* Trial Dates */}
        <div className="grid grid-cols-2 gap-3">
          <div className="text-sm">
            <p className="text-slate-600 text-xs mb-1">Started</p>
            <p className="font-medium text-slate-900">{formatDate(trialInfo.startDate)}</p>
          </div>
          <div className="text-sm">
            <p className="text-slate-600 text-xs mb-1">Expires</p>
            <p className="font-medium text-slate-900">{formatDate(trialInfo.expiryDate)}</p>
          </div>
        </div>

        {/* Premium Features Info */}
        <div className="bg-white rounded p-3">
          <div className="flex items-start gap-2">
            <FiTrendingUp className="w-4 h-4 text-cyan-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm">
              <p className="font-medium text-slate-900 mb-1">Premium Features Included</p>
              <ul className="text-slate-600 text-xs space-y-1">
                <li>✓ Advanced job search</li>
                <li>✓ Auto-apply settings</li>
                <li>✓ AI recommendations</li>
                <li>✓ Resume analysis</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Upgrade CTA */}
        {trialInfo.daysRemaining <= 7 && (
          <button
            onClick={() => navigate('/subscription')}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition duration-200"
          >
            Upgrade to Keep Premium Access
          </button>
        )}
      </div>
    </div>
  );
}
