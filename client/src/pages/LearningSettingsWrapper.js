import React, { useState } from 'react';
import { FiSettings } from 'react-icons/fi';

function LearningSettingsWrapper() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    emailUpdates: true,
    difficulty: 'intermediate'
  });

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6 border border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2 mb-6">
          <FiSettings size={28} />
          Learning Settings
        </h2>

        <div className="space-y-4">
          {/* Difficulty Level */}
          <div className="border-b pb-4">
            <label className="block text-sm font-semibold text-slate-900 mb-2">Default Difficulty</label>
            <select
              value={settings.difficulty}
              onChange={(e) => setSettings({...settings, difficulty: e.target.value})}
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
            </select>
          </div>

          {/* Notifications Toggle */}
          <div className="border-b pb-4 flex items-center justify-between">
            <div>
              <label className="block text-sm font-semibold text-slate-900">Notifications</label>
              <p className="text-xs text-slate-500">Receive practice reminders</p>
            </div>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={(e) => setSettings({...settings, notifications: e.target.checked})}
              className="w-5 h-5 rounded"
            />
          </div>

          {/* Email Updates Toggle */}
          <div className="border-b pb-4 flex items-center justify-between">
            <div>
              <label className="block text-sm font-semibold text-slate-900">Email Updates</label>
              <p className="text-xs text-slate-500">Weekly learning summary</p>
            </div>
            <input
              type="checkbox"
              checked={settings.emailUpdates}
              onChange={(e) => setSettings({...settings, emailUpdates: e.target.checked})}
              className="w-5 h-5 rounded"
            />
          </div>

          {/* Dark Mode Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <label className="block text-sm font-semibold text-slate-900">Dark Mode</label>
              <p className="text-xs text-slate-500">Dark dashboard theme</p>
            </div>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={(e) => setSettings({...settings, darkMode: e.target.checked})}
              className="w-5 h-5 rounded"
            />
          </div>
        </div>

        {/* Save Button */}
        <button className="mt-6 w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-2 rounded-lg transition">
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default LearningSettingsWrapper;
