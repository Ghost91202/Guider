import React, { useState, useEffect } from 'react';
import { FiSettings, FiSave, FiRefreshCw, FiAlertCircle } from 'react-icons/fi';
import axios from 'axios';

function LearningSettingsWrapper() {
  const token = localStorage.getItem('token');
  const [settings, setSettings] = useState({
    preferredJobRole: 'Backend Developer',
    learningGoals: ['Master Algorithms', 'Learn System Design'],
    dailyPracticeReminder: true,
    autoStudyPlan: true,
    targetCompletionDate: '',
    preferredDifficulty: 'Medium',
    focusAreas: ['Data Structures', 'Algorithms'],
    notificationSettings: {
      emailNotifications: true,
      pushNotifications: true,
      weeklyReports: true
    }
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/learning/settings', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSettings(res.data);
      setError('');
    } catch (err) {
      console.error('Error fetching settings:', err);
      setError('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    try {
      setSaving(true);
      const res = await axios.post('/api/learning/settings',
        settings,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSettings(res.data.settings);
      setMessage('Settings saved successfully!');
      setError('');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Error saving settings:', err);
      setError('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const jobRoles = [
    'Backend Developer',
    'Frontend Developer',
    'Full Stack Developer',
    'Data Scientist',
    'DevOps Engineer'
  ];

  const difficulties = ['Easy', 'Medium', 'Hard'];

  const focusAreasOptions = [
    'Data Structures',
    'Algorithms',
    'System Design',
    'Behavioral',
    'Coding',
    'Problem Solving',
    'Database Design',
    'API Design'
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading settings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2 flex items-center gap-3">
            <FiSettings className="text-cyan-600" />
            Learning Settings
          </h1>
          <p className="text-slate-600">Customize your learning experience</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <FiAlertCircle className="text-red-600 flex-shrink-0 mt-0.5" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {message && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-green-700">✓ {message}</p>
          </div>
        )}

        <div className="bg-white rounded-lg shadow-md p-8 space-y-8">
          {/* Job Role Selection */}
          <div>
            <label className="block text-lg font-bold text-slate-900 mb-4">
              Preferred Job Role
            </label>
            <select
              value={settings.preferredJobRole || ''}
              onChange={(e) => setSettings({ ...settings, preferredJobRole: e.target.value })}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            >
              {jobRoles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <p className="text-sm text-slate-500 mt-2">Choose your target job role to get personalized recommendations</p>
          </div>

          {/* Learning Goals */}
          <div>
            <label className="block text-lg font-bold text-slate-900 mb-4">
              Learning Goals
            </label>
            <textarea
              value={(settings.learningGoals || []).join(', ')}
              onChange={(e) => setSettings({
                ...settings,
                learningGoals: e.target.value.split(',').map(g => g.trim()).filter(g => g)
              })}
              placeholder="e.g., Master Algorithms, Learn System Design, Behavioral Prep"
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              rows={3}
            />
            <p className="text-sm text-slate-500 mt-2">Enter your learning goals separated by commas</p>
          </div>

          {/* Focus Areas */}
          <div>
            <label className="block text-lg font-bold text-slate-900 mb-4">
              Focus Areas
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {focusAreasOptions.map(area => (
                <button
                  key={area}
                  onClick={() => {
                    const current = settings.focusAreas || [];
                    if (current.includes(area)) {
                      setSettings({
                        ...settings,
                        focusAreas: current.filter(a => a !== area)
                      });
                    } else {
                      setSettings({
                        ...settings,
                        focusAreas: [...current, area]
                      });
                    }
                  }}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    (settings.focusAreas || []).includes(area)
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-lg font-bold text-slate-900 mb-4">
              Preferred Difficulty Level
            </label>
            <div className="flex gap-3">
              {difficulties.map(d => (
                <button
                  key={d}
                  onClick={() => setSettings({ ...settings, preferredDifficulty: d })}
                  className={`px-6 py-3 rounded-lg font-medium transition ${
                    settings.preferredDifficulty === d
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Learning Preferences */}
          <div>
            <label className="block text-lg font-bold text-slate-900 mb-4">
              Learning Preferences
            </label>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.dailyPracticeReminder || false}
                  onChange={(e) => setSettings({
                    ...settings,
                    dailyPracticeReminder: e.target.checked
                  })}
                  className="w-4 h-4 rounded"
                />
                <span className="text-slate-700">Send daily practice reminders</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.autoStudyPlan || false}
                  onChange={(e) => setSettings({
                    ...settings,
                    autoStudyPlan: e.target.checked
                  })}
                  className="w-4 h-4 rounded"
                />
                <span className="text-slate-700">Auto-generate personalized study plans</span>
              </label>
            </div>
          </div>

          {/* Notification Settings */}
          <div>
            <label className="block text-lg font-bold text-slate-900 mb-4">
              Notifications
            </label>
            <div className="space-y-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notificationSettings?.emailNotifications || false}
                  onChange={(e) => setSettings({
                    ...settings,
                    notificationSettings: {
                      ...settings.notificationSettings,
                      emailNotifications: e.target.checked
                    }
                  })}
                  className="w-4 h-4 rounded"
                />
                <span className="text-slate-700">Email notifications</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notificationSettings?.pushNotifications || false}
                  onChange={(e) => setSettings({
                    ...settings,
                    notificationSettings: {
                      ...settings.notificationSettings,
                      pushNotifications: e.target.checked
                    }
                  })}
                  className="w-4 h-4 rounded"
                />
                <span className="text-slate-700">Push notifications</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notificationSettings?.weeklyReports || false}
                  onChange={(e) => setSettings({
                    ...settings,
                    notificationSettings: {
                      ...settings.notificationSettings,
                      weeklyReports: e.target.checked
                    }
                  })}
                  className="w-4 h-4 rounded"
                />
                <span className="text-slate-700">Weekly progress reports</span>
              </label>
            </div>
          </div>

          {/* Target Completion Date */}
          <div>
            <label className="block text-lg font-bold text-slate-900 mb-4">
              Target Completion Date
            </label>
            <input
              type="date"
              value={settings.targetCompletionDate ? new Date(settings.targetCompletionDate).toISOString().split('T')[0] : ''}
              onChange={(e) => setSettings({
                ...settings,
                targetCompletionDate: e.target.value ? new Date(e.target.value).toISOString() : ''
              })}
              className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>

          {/* Save Button */}
          <div className="flex gap-3 pt-6 border-t">
            <button
              onClick={handleSaveSettings}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 disabled:opacity-50"
            >
              <FiSave /> {saving ? 'Saving...' : 'Save Settings'}
            </button>
            <button
              onClick={fetchSettings}
              className="flex items-center gap-2 px-6 py-3 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300"
            >
              <FiRefreshCw /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearningSettingsWrapper;
