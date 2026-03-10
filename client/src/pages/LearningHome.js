import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiBook, FiCode, FiUsers, FiTarget, FiTrendingUp, FiAward,
  FiChevronRight, FiZap
} from 'react-icons/fi';

function LearningHome() {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    todayPoints: 145,
    todaySessions: 3,
    todayTime: 120,
    weekPoints: 980,
    streak: 7,
    rank: 142,
    totalSessions: 45,
    totalPoints: 3240,
    hoursSpent: 87
  });

  // Simulate live updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        ...prev,
        todayPoints: prev.todayPoints + Math.floor(Math.random() * 20)
      }));
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      id: 1,
      title: 'Job Roadmaps',
      description: '30-day career paths with structured learning',
      icon: FiTarget,
      progress: 35,
      color: '#0ea5e9',
      bgColor: '#0c4a6e',
      current: 2,
      total: 5,
      link: '/learning-dashboard/roadmaps'
    },
    {
      id: 2,
      title: 'Interview Questions',
      description: 'Learn from curated interview questions',
      icon: FiBook,
      progress: 67,
      color: '#06b6d4',
      bgColor: '#164e63',
      current: 250,
      total: 500,
      link: '/learning-dashboard/interview-questions'
    },
    {
      id: 3,
      title: 'Coding Challenges',
      description: 'Master algorithms & data structures',
      icon: FiCode,
      progress: 42,
      color: '#14b8a6',
      bgColor: '#134e4a',
      current: 42,
      total: 100,
      link: '/learning-dashboard/practice'
    },
    {
      id: 4,
      title: 'Mock Interviews',
      description: 'Practice with AI mock interviews',
      icon: FiUsers,
      progress: 58,
      color: '#f59e0b',
      bgColor: '#78350f',
      current: 7,
      total: 12,
      link: '/learning-dashboard/mock-interviews'
    },
    {
      id: 5,
      title: 'Skill Analysis',
      description: 'Identify gaps & track growth',
      icon: FiTrendingUp,
      progress: 48,
      color: '#8b5cf6',
      bgColor: '#3730a3',
      current: 12,
      total: 25,
      link: '/learning-dashboard/performance'
    },
    {
      id: 6,
      title: 'Performance',
      description: 'View analytics & leaderboard',
      icon: FiAward,
      progress: 0,
      color: '#ec4899',
      bgColor: '#831843',
      current: 0,
      total: 0,
      link: '/learning-dashboard/performance'
    }
  ];

  const activities = [
    { id: 1, type: 'challenge', title: 'Completed Binary Search Challenge', points: '+50', icon: FiCode, color: '#14b8a6', time: '2 hours ago' },
    { id: 2, type: 'interview', title: 'Practiced Behavioral Interview', points: '+35', icon: FiUsers, color: '#f59e0b', time: '5 hours ago' },
    { id: 3, type: 'roadmap', title: 'Completed Frontend Stage 2', points: '+40', icon: FiTarget, color: '#0ea5e9', time: 'Yesterday' },
    { id: 4, type: 'question', title: 'Solved 5 Interview Questions', points: '+25', icon: FiBook, color: '#06b6d4', time: 'Yesterday' }
  ];

  return (
    <div style={{ background: 'linear-gradient(135deg, #0f172a 0%, #0c4a6e 100%)' }} className="rounded-xl overflow-hidden">
      {/* Header */}
      <div className="border-b" style={{ borderColor: '#1e293b', background: '#0f172a' }}>
        <div className="px-6 py-8	">
          <h2 className="text-3xl font-bold" style={{ color: '#f1f5f9' }}>Learning Dashboard</h2>
          <p className="text-sm mt-2" style={{ color: '#94a3b8' }}>Master your skills with structured learning paths and practice</p>
        </div>
      </div>

      <div className="px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Live Tracker */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Today's Stats */}
              <div className="rounded-lg p-4 border" style={{ background: '#1e293b', borderColor: '#334155' }}>
                <p className="text-xs font-semibold uppercase" style={{ color: '#94a3b8' }}>Today's Points</p>
                <h3 className="text-2xl font-bold mt-2" style={{ color: '#0ea5e9' }}>{stats.todayPoints}</h3>
                <p className="text-xs mt-2" style={{ color: '#64748b' }}>from {stats.todaySessions} sessions</p>
              </div>
              {/* This Week */}
              <div className="rounded-lg p-4 border" style={{ background: '#1e293b', borderColor: '#334155' }}>
                <p className="text-xs font-semibold uppercase" style={{ color: '#94a3b8' }}>This Week</p>
                <h3 className="text-2xl font-bold mt-2" style={{ color: '#06b6d4' }}>{stats.weekPoints}</h3>
                <p className="text-xs mt-2" style={{ color: '#64748b' }}>total points</p>
              </div>
              {/* Streak */}
              <div className="rounded-lg p-4 border" style={{ background: '#1e293b', borderColor: '#334155' }}>
                <p className="text-xs font-semibold uppercase" style={{ color: '#94a3b8' }}>Streak</p>
                <h3 className="text-2xl font-bold mt-2 flex items-center gap-1" style={{ color: '#f59e0b' }}>
                  {stats.streak} <FiZap size={20} />
                </h3>
                <p className="text-xs mt-2" style={{ color: '#64748b' }}>days in a row</p>
              </div>
              {/* Global Rank */}
              <div className="rounded-lg p-4 border" style={{ background: '#1e293b', borderColor: '#334155' }}>
                <p className="text-xs font-semibold uppercase" style={{ color: '#94a3b8' }}>Rank</p>
                <h3 className="text-2xl font-bold mt-2" style={{ color: '#8b5cf6' }}>#{stats.rank}</h3>
                <p className="text-xs mt-2" style={{ color: '#64748b' }}>global</p>
              </div>
            </div>

            {/* Learning Features Grid */}
            <div>
              <h2 className="text-xl font-bold mb-4" style={{ color: '#f1f5f9' }}>Your Learning Paths</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <button
                      key={feature.id}
                      onClick={() => navigate(feature.link)}
                      className="p-5 rounded-lg border text-left hover:opacity-80 transition"
                      style={{ background: '#1e293b', borderColor: '#334155' }}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center"
                          style={{ background: feature.bgColor }}
                        >
                          <Icon style={{ color: feature.color }} size={20} />
                        </div>
                        <FiChevronRight style={{ color: '#64748b' }} />
                      </div>
                      <h3 className="font-bold text-sm" style={{ color: '#f1f5f9' }}>
                        {feature.title}
                      </h3>
                      <p className="text-xs mt-1" style={{ color: '#94a3b8' }}>
                        {feature.description}
                      </p>
                      <div className="mt-3 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold" style={{ color: feature.color }}>
                            {feature.progress}%
                          </span>
                          <span className="text-xs" style={{ color: '#64748b' }}>
                            {feature.current}/{feature.total}
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full" style={{ background: '#334155' }}>
                          <div
                            className="h-full transition-all rounded-full"
                            style={{
                              width: `${feature.progress}%`,
                              background: feature.color
                            }}
                          ></div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h2 className="text-xl font-bold mb-4" style={{ color: '#f1f5f9' }}>Recent Activity</h2>
              <div className="space-y-2 rounded-lg p-4 border" style={{ background: '#1e293b', borderColor: '#334155' }}>
                {activities.map((activity) => {
                  const Icon = activity.icon;
                  return (
                    <div key={activity.id} className="flex items-center justify-between py-3 border-b" style={{ borderColor: '#334155' }}>
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: `${activity.color}20` }}
                        >
                          <Icon style={{ color: activity.color }} size={16} />
                        </div>
                        <div>
                          <p className="text-sm font-medium" style={{ color: '#f1f5f9' }}>
                            {activity.title}
                          </p>
                          <p className="text-xs" style={{ color: '#64748b' }}>
                            {activity.time}
                          </p>
                        </div>
                      </div>
                      <span className="text-sm font-bold" style={{ color: '#14b8a6' }}>
                        {activity.points}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Daily Challenge CTA */}
            <div
              className="rounded-lg p-6 border text-center"
              style={{
                background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
                borderColor: '#334155'
              }}
            >
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-bold text-lg mb-2" style={{ color: '#f1f5f9' }}>
                Daily Challenge
              </h3>
              <p className="text-xs mb-4" style={{ color: '#94a3b8' }}>
                Complete today's coding and interview challenges
              </p>
              <button
                onClick={() => navigate('/learning-dashboard/daily-challenges')}
                className="w-full py-2 rounded-lg font-semibold text-sm transition"
                style={{ background: '#0ea5e9', color: '#f1f5f9' }}
              >
                Start Challenge →
              </button>
            </div>

            {/* Overall Stats */}
            <div className="rounded-lg p-6 border" style={{ background: '#1e293b', borderColor: '#334155' }}>
              <h3 className="font-bold mb-4" style={{ color: '#f1f5f9' }}>Overall Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: '#94a3b8' }}>Total Sessions</span>
                  <span className="font-bold" style={{ color: '#0ea5e9' }}>{stats.totalSessions}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: '#94a3b8' }}>Total Points</span>
                  <span className="font-bold" style={{ color: '#06b6d4' }}>{stats.totalPoints}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm" style={{ color: '#94a3b8' }}>Hours Spent</span>
                  <span className="font-bold" style={{ color: '#14b8a6' }}>{stats.hoursSpent}h</span>
                </div>
              </div>
            </div>

            {/* Leaderboard Quick View */}
            <button
              onClick={() => navigate('/learning-dashboard/leaderboard')}
              className="w-full rounded-lg p-4 border text-left hover:opacity-80 transition"
              style={{ background: '#1e293b', borderColor: '#334155' }}
            >
              <div className="flex items-center gap-2 mb-2">
                <FiAward style={{ color: '#f59e0b' }} />
                <span className="font-bold" style={{ color: '#f1f5f9' }}>Leaderboard</span>
              </div>
              <p className="text-xs" style={{ color: '#94a3b8' }}>See where you stand</p>
              <p className="text-sm font-bold mt-2" style={{ color: '#f59e0b' }}>#{stats.rank}</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LearningHome;
