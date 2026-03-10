import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiBarChart2, FiTrendingUp, FiTarget, FiAward, FiRefreshCw } from 'react-icons/fi';

function PerformanceTracker() {
  const token = localStorage.getItem('token');
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    codingAccuracy: 0,
    mockInterviewScore: 0,
    practiceScore: 0,
    questionsAttempted: 0,
    codesSubmitted: 0,
    mockInterviewsCompleted: 0,
    currentStreak: 0,
    totalPoints: 0,
    rank: '--',
    hoursSpent: 0
  });

  useEffect(() => {
    fetchPerformanceData();
  }, []);

  const fetchPerformanceData = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/learning/performance', {
        headers: { Authorization: `Bearer ${token}` }
      });

      setStats({
        codingAccuracy: res.data.codingAccuracy || 0,
        mockInterviewScore: res.data.mockInterviewsCompleted > 0 ? 75 : 0,
        practiceScore: Math.round(((res.data.codingAccuracy + (res.data.mockInterviewsCompleted ? 75 : 0)) / 2)),
        questionsAttempted: res.data.questionsSolved || 0,
        codesSubmitted: 0,
        mockInterviewsCompleted: res.data.mockInterviewsCompleted || 0,
        currentStreak: res.data.streakDays || 0,
        totalPoints: res.data.totalPoints || 0,
        rank: res.data.rank || '--',
        hoursSpent: res.data.hoursSpent || 0,
        learningConsistency: res.data.learningConsistency || 0
      });
    } catch (err) {
      console.error('Error fetching performance:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading performance data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2 flex items-center gap-3">
              <FiBarChart2 className="text-indigo-600" />
              Performance Tracker
            </h1>
            <p className="text-slate-600">
              Monitor your interview preparation progress and performance metrics
            </p>
          </div>
          <button
            onClick={fetchPerformanceData}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md"
          >
            <FiRefreshCw size={18} /> Refresh
          </button>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Coding Accuracy</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{stats.codingAccuracy}%</p>
              </div>
              <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                <FiTarget className="text-cyan-600 text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Mock Interview Score</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{stats.mockInterviewScore}%</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <FiAward className="text-green-600 text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Practice Score</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">{stats.practiceScore}%</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <FiTrendingUp className="text-purple-600 text-xl" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Your Rank</p>
                <p className="text-3xl font-bold text-slate-900 mt-2">#{stats.rank}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                <FiAward className="text-yellow-600 text-xl" />
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-slate-600 text-sm mb-2">Questions Attempted</p>
            <p className="text-2xl font-bold text-slate-900">{stats.questionsAttempted}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-slate-600 text-sm mb-2">Mock Interviews Completed</p>
            <p className="text-2xl font-bold text-slate-900">{stats.mockInterviewsCompleted}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-slate-600 text-sm mb-2">Current Streak</p>
            <p className="text-2xl font-bold text-slate-900">{stats.currentStreak} days</p>
          </div>
        </div>

        {/* Additional Stats */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Overall Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div>
              <p className="text-slate-600 text-sm mb-1">Total Points</p>
              <p className="text-2xl font-bold text-cyan-600">{stats.totalPoints}</p>
            </div>
            <div>
              <p className="text-slate-600 text-sm mb-1">Hours Spent</p>
              <p className="text-2xl font-bold text-green-600">{stats.hoursSpent}h</p>
            </div>
            <div>
              <p className="text-slate-600 text-sm mb-1">Learning Consistency</p>
              <p className="text-2xl font-bold text-purple-600">{stats.learningConsistency}%</p>
            </div>
            <div>
              <p className="text-slate-600 text-sm mb-1">Improvement</p>
              <p className="text-2xl font-bold text-indigo-600">+{Math.round(stats.codingAccuracy / 10)}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PerformanceTracker;
