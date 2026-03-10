import React, { useState, useEffect } from 'react';
import { FiToggle2, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';
import axios from 'axios';

export default function AutoApplySettings({ userId, onSettingsSaved }) {
  const [settings, setSettings] = useState({
    autoApplyEnabled: false,
    minMatchScore: 75,
    maxApplicationsPerDay: 5,
    maxApplicationsPerWeek: 20,
    avoidReapplyDays: 30,
    ignoreManualQuestionJobs: true,
    respectSalaryExpectation: true,
    salaryExpectation: 50000,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    // Fetch user's auto-apply settings
    const fetchSettings = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`http://localhost:5000/api/candidate/auto-apply-settings`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.data.settings) {
          setSettings(response.data.settings);
        }
      } catch (err) {
        console.log('Using default auto-apply settings');
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchSettings();
    }
  }, [userId]);

  const handleSettingChange = (key, value) => {
    setSettings((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    setMessage(null);

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        'http://localhost:5000/api/candidate/auto-apply-settings',
        { settings },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage({
        type: 'success',
        text: 'Auto-apply settings saved successfully!',
      });

      if (onSettingsSaved) {
        onSettingsSaved(response.data.settings);
      }

      setTimeout(() => setMessage(null), 5000);
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'Failed to save settings',
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-slate-600">Loading settings...</div>;
  }

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-8">
      {/* Header */}
      <div className="flex items-start gap-3 mb-8">
        <FiToggle2 className="text-2xl text-slate-400 mt-1" />
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Auto Apply Settings</h2>
          <p className="text-slate-600 text-sm mt-1">
            Automatically apply to jobs matching your criteria while maintaining safety rules
          </p>
        </div>
      </div>

      {/* Message */}
      {message && (
        <div
          className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
            message.type === 'success'
              ? 'bg-green-50 border border-green-200 text-green-800'
              : 'bg-red-50 border border-red-200 text-red-800'
          }`}
        >
          {message.type === 'success' ? (
            <FiCheckCircle className="text-lg flex-shrink-0 mt-0.5" />
          ) : (
            <FiAlertCircle className="text-lg flex-shrink-0 mt-0.5" />
          )}
          <span>{message.text}</span>
        </div>
      )}

      {/* Main Toggle */}
      <div className="mb-8 p-6 bg-gradient-to-br from-blue-50 to-purple-50 border border-cyan-200 rounded-lg">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">Enable Auto Apply</h3>
            <p className="text-sm text-slate-600 mt-1">
              Let Guider automatically apply to jobs that match your preferences
            </p>
          </div>
          <button
            onClick={() => handleSettingChange('autoApplyEnabled', !settings.autoApplyEnabled)}
            className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
              settings.autoApplyEnabled ? 'bg-cyan-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                settings.autoApplyEnabled ? 'translate-x-7' : 'translate-x-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Settings Grid */}
      {settings.autoApplyEnabled && (
        <div className="space-y-6">
          {/* Match Score */}
          <div className="border-b border-slate-200 pb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Minimum Match Score: {settings.minMatchScore}%
            </label>
            <input
              type="range"
              min="50"
              max="100"
              step="5"
              value={settings.minMatchScore}
              onChange={(e) => handleSettingChange('minMatchScore', parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <p className="text-sm text-slate-600 mt-2">
              Only apply to jobs with at least {settings.minMatchScore}% compatibility score
            </p>
          </div>

          {/* Daily Limit */}
          <div className="border-b border-slate-200 pb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Maximum Applications Per Day
            </label>
            <select
              value={settings.maxApplicationsPerDay}
              onChange={(e) => handleSettingChange('maxApplicationsPerDay', parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {[1, 2, 3, 5, 10, 15].map((num) => (
                <option key={num} value={num}>{num} applications</option>
              ))}
            </select>
            <p className="text-sm text-slate-600 mt-2">
              Protect yourself from applying too many times in one day
            </p>
          </div>

          {/* Weekly Limit */}
          <div className="border-b border-slate-200 pb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Maximum Applications Per Week
            </label>
            <select
              value={settings.maxApplicationsPerWeek}
              onChange={(e) => handleSettingChange('maxApplicationsPerWeek', parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {[10, 15, 20, 25, 30, 40, 50].map((num) => (
                <option key={num} value={num}>{num} applications</option>
              ))}
            </select>
          </div>

          {/* Reapply Avoidance */}
          <div className="border-b border-slate-200 pb-6">
            <label className="block text-sm font-semibold text-slate-900 mb-3">
              Avoid Reapplying For (days)
            </label>
            <select
              value={settings.avoidReapplyDays}
              onChange={(e) => handleSettingChange('avoidReapplyDays', parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {[7, 14, 21, 30, 60, 90].map((num) => (
                <option key={num} value={num}>{num} days</option>
              ))}
            </select>
            <p className="text-sm text-slate-600 mt-2">
              Don't apply to the same company more than once within this period
            </p>
          </div>

          {/* Salary Expectation */}
          <div className="border-b border-slate-200 pb-6">
            <label className="flex items-center gap-3 mb-4">
              <input
                type="checkbox"
                checked={settings.respectSalaryExpectation}
                onChange={(e) => handleSettingChange('respectSalaryExpectation', e.target.checked)}
                className="w-4 h-4 text-cyan-600 rounded focus:ring-2 focus:ring-cyan-500"
              />
              <span className="text-sm font-semibold text-slate-900">
                Respect Salary Expectation
              </span>
            </label>
            {settings.respectSalaryExpectation && (
              <input
                type="number"
                value={settings.salaryExpectation}
                onChange={(e) => handleSettingChange('salaryExpectation', parseInt(e.target.value))}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                placeholder="Minimum salary expectation"
              />
            )}
            <p className="text-sm text-slate-600 mt-2">
              Skip jobs that are below your salary expectations
            </p>
          </div>

          {/* Skip Manual Questions */}
          <div className="pb-6">
            <label className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={settings.ignoreManualQuestionJobs}
                onChange={(e) => handleSettingChange('ignoreManualQuestionJobs', e.target.checked)}
                className="w-4 h-4 text-cyan-600 rounded focus:ring-2 focus:ring-cyan-500"
              />
              <span className="text-sm font-semibold text-slate-900">
                Skip Jobs Requiring Manual Questions
              </span>
            </label>
            <p className="text-sm text-slate-600 mt-2">
              Only auto-apply to jobs with standard forms (no essay questions)
            </p>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between">
        <p className="text-sm text-slate-600">
          Changes are saved immediately
        </p>
        <button
          onClick={handleSaveSettings}
          disabled={saving}
          className="px-6 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {/* Safety Notice */}
      <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
        <div className="flex items-start gap-3">
          <FiAlertCircle className="text-yellow-600 text-lg flex-shrink-0 mt-0.5" />
          <div className="text-sm text-yellow-800">
            <p className="font-semibold mb-2">Safety First</p>
            <ul className="space-y-1 text-xs">
              <li>• Auto-apply will never apply to jobs twice in {settings.avoidReapplyDays} days</li>
              <li>• Daily and weekly limits are strictly enforced</li>
              <li>• You can disable auto-apply at any time</li>
              <li>• Spam detection prevents suspicious patterns</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
