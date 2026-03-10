import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiBook, FiCode, FiUsers, FiTarget, FiTrendingUp, FiAward,
  FiChevronRight, FiClock, FiCheckCircle, FiArrowRight, FiStar, FiZap,
  FiMenu, FiX, FiBriefcase, FiHome, FiSettings, FiLogOut, FiCpu, FiGrid
} from 'react-icons/fi';
import AIAssistant from '../components/AIAssistant';
import RoadmapGenerator from '../components/RoadmapGenerator';
import StudyPlanGenerator from '../components/StudyPlanGenerator';
import MockInterviewUI from '../components/MockInterviewUI';
import SkillGapAnalyzer from '../components/SkillGapAnalyzer';

// @ts-ignore
function LearningDashboard({ user }) {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('home');

  // Redirect if not authenticated
  useEffect(() => {
    if (!token || !user || !user._id) {
      navigate('/login');
    }
  }, [token, user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleSwitchDashboard = () => {
    navigate('/choose-dashboard');
  };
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
      link: '/job-roadmaps'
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
      link: '/interview-questions'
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
      link: '/coding-practice'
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
      link: '/mock-interviews'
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
      link: '/skill-gap'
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
      link: '/performance-tracker'
    },
    {
      id: 7,
      title: 'Whiteboard',
      description: 'Visual planning & diagramming',
      icon: FiCpu,
      progress: 0,
      color: '#06b6d4',
      bgColor: '#164e63',
      current: 0,
      total: 0,
      link: '/whiteboard'
    }
  ];

  const activities = [
    { id: 1, type: 'challenge', title: 'Completed Binary Search Challenge', points: '+50', icon: FiCode, color: '#14b8a6', time: '2 hours ago' },
    { id: 2, type: 'interview', title: 'Practiced Behavioral Interview', points: '+35', icon: FiUsers, color: '#f59e0b', time: '5 hours ago' },
    { id: 3, type: 'roadmap', title: 'Completed Frontend Stage 2', points: '+40', icon: FiTarget, color: '#0ea5e9', time: 'Yesterday' },
    { id: 4, type: 'question', title: 'Solved 5 Interview Questions', points: '+25', icon: FiBook, color: '#06b6d4', time: 'Yesterday' }
  ];

  // Sidebar menu items
  const sidebarMenuItems = [
    { id: 'home', label: 'Learning Home', icon: FiHome, section: 'home' },
    { id: 'roadmaps', label: 'Job Roadmaps', icon: FiTarget, link: '/job-roadmaps' },
    { id: 'questions', label: 'Interview Questions', icon: FiBook, link: '/interview-questions' },
    { id: 'coding', label: 'Coding Practice', icon: FiCode, link: '/coding-practice' },
    { id: 'mock', label: 'Mock Interviews', icon: FiUsers, link: '/mock-interviews' },
    { id: 'daily', label: 'Daily Challenges', icon: FiZap, link: '/daily-challenge' },
    { id: 'whiteboard', label: 'Whiteboard', icon: FiCpu, link: '/whiteboard' },
    { id: 'performance', label: 'Performance Tracker', icon: FiTrendingUp, link: '/performance-tracker' },
    { id: 'leaderboard', label: 'Leaderboard', icon: FiAward, link: '/leaderboard' },
    // AI Features Section
    { id: 'ai-header', label: '🤖 AI Features', icon: FiCpu, section: 'ai-header', isHeader: true },
    { id: 'ai-roadmap', label: '🗺️ AI Roadmap Generator', icon: FiTarget, section: 'ai-roadmap' },
    { id: 'ai-study-plan', label: '📅 AI Study Plan', icon: FiBook, section: 'ai-study-plan' },
    { id: 'ai-mock', label: '🎬 AI Mock Interview', icon: FiUsers, section: 'ai-mock' },
    { id: 'ai-gap', label: '🔍 Skill Gap Analyzer', icon: FiTrendingUp, section: 'ai-gap' },
    { id: 'settings', label: 'Settings', icon: FiSettings, section: 'settings' }
  ];

  if (!user || !user._id) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-slate-200 transition-all duration-300 flex flex-col h-screen z-40 overflow-hidden`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between flex-shrink-0">
          {sidebarOpen && <h2 className="font-bold text-slate-900">Learning Suite</h2>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-1 hover:bg-slate-100 rounded"
          >
            {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {sidebarMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.section;

            // Special styling for header items
            if (item.isHeader) {
              return (
                <div key={item.id} className={`px-4 py-3 ${sidebarOpen ? 'block' : 'hidden'}`}>
                  <p className="text-xs font-bold uppercase text-slate-500 tracking-wide">{item.label}</p>
                  <div className="mt-2 h-px bg-gradient-to-r from-blue-200 to-transparent"></div>
                </div>
              );
            }

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.link) {
                    navigate(item.link);
                  } else {
                    setActiveSection(item.section);
                  }
                  if (window.innerWidth < 768) setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition ${
                  isActive
                    ? 'bg-cyan-50 text-cyan-600'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
                title={!sidebarOpen ? item.label : undefined}
              >
                <Icon size={20} className="flex-shrink-0" />
                {sidebarOpen && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        {/* Dashboard Switcher */}
        <div className="p-4 border-t border-slate-200 space-y-2 flex-shrink-0">
          <button
            onClick={handleSwitchDashboard}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg bg-cyan-50 text-cyan-600 hover:bg-cyan-100 transition text-sm font-medium ${
              !sidebarOpen && 'justify-center'
            }`}
            title={!sidebarOpen ? 'Switch Dashboard' : undefined}
          >
            <FiBriefcase size={20} />
            {sidebarOpen && 'Job Dashboard'}
          </button>
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 transition text-sm font-medium ${
              !sidebarOpen && 'justify-center'
            }`}
            title={!sidebarOpen ? 'Logout' : undefined}
          >
            <FiLogOut size={20} />
            {sidebarOpen && 'Logout'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col w-full">
        {/* Top Header */}
        <div className="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden md:block p-2 hover:bg-slate-100 rounded-lg"
            >
              {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
            <h1 className="text-2xl font-bold text-slate-900">Learning Dashboard</h1>
            <div className="text-right">
              <p className="text-sm font-medium text-slate-900">{user.name}</p>
              <p className="text-xs text-slate-500">{user.email}</p>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto bg-slate-50">
          {/* Content Header */}
          <div className="bg-white border-b border-slate-200">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
              <h2 className="text-3xl font-bold text-black mb-2">Learning Hub</h2>
              <p className="text-sm text-slate-600">Master your skills with structured learning paths and practice</p>
            </div>
          </div>

          <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
            {/* AI Features Section */}
            {activeSection === 'ai-roadmap' && (
              <div>
                <RoadmapGenerator />
              </div>
            )}
            {activeSection === 'ai-study-plan' && (
              <div>
                <StudyPlanGenerator />
              </div>
            )}
            {activeSection === 'ai-mock' && (
              <div>
                <MockInterviewUI />
              </div>
            )}
            {activeSection === 'ai-gap' && (
              <div>
                <SkillGapAnalyzer />
              </div>
            )}

            {/* Default Home Section */}
            {activeSection === 'home' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-8">
                {/* Live Tracker */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {/* Today's Stats */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <p className="text-xs font-semibold uppercase text-slate-600">Today's Points</p>
                    <h3 className="text-2xl font-bold mt-2 text-black">{stats.todayPoints}</h3>
                    <p className="text-xs mt-2 text-slate-500">from {stats.todaySessions} sessions</p>
                  </div>
                  {/* This Week */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <p className="text-xs font-semibold uppercase text-slate-600">This Week</p>
                    <h3 className="text-2xl font-bold mt-2 text-black">{stats.weekPoints}</h3>
                    <p className="text-xs mt-2 text-slate-500">total points</p>
                  </div>
                  {/* Streak */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <p className="text-xs font-semibold uppercase text-slate-600">Streak</p>
                    <h3 className="text-2xl font-bold mt-2 flex items-center gap-1 text-black">
                      {stats.streak} <FiZap size={20} />
                    </h3>
                    <p className="text-xs mt-2 text-slate-500">days in a row</p>
                  </div>
                  {/* Global Rank */}
                  <div className="bg-white border border-slate-200 rounded-lg p-4">
                    <p className="text-xs font-semibold uppercase text-slate-600">Rank</p>
                    <h3 className="text-2xl font-bold mt-2 text-black">#{stats.rank}</h3>
                    <p className="text-xs mt-2 text-slate-500">global</p>
                  </div>
                </div>

                {/* Learning Features Grid */}
                <div>
                  <h2 className="text-xl font-bold mb-4 text-black">Your Learning Paths</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {features.map((feature) => {
                      const Icon = feature.icon;
                      return (
                        <button
                          key={feature.id}
                          onClick={() => navigate(feature.link)}
                          className="p-5 rounded-lg border border-slate-200 bg-white text-left hover:shadow-md transition"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-slate-100">
                              <Icon size={20} className="text-black" />
                            </div>
                            <FiChevronRight className="text-slate-400" />
                          </div>
                          <h3 className="font-bold text-sm text-black">{feature.title}</h3>
                          <p className="text-xs mt-1 text-slate-600">{feature.description}</p>
                          <div className="mt-3 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold text-black">{feature.progress}%</span>
                              <span className="text-xs text-slate-500">{feature.current}/{feature.total}</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-slate-200">
                              <div
                                className="h-full transition-all rounded-full bg-black"
                                style={{ width: `${feature.progress}%` }}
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
                  <h2 className="text-xl font-bold mb-4 text-black">Recent Activity</h2>
                  <div className="space-y-2 rounded-lg p-4 border border-slate-200 bg-white">
                    {activities.map((activity) => {
                      const Icon = activity.icon;
                      return (
                        <div key={activity.id} className="flex items-center justify-between py-3 border-b border-slate-200 last:border-b-0">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-slate-100">
                              <Icon size={16} className="text-black" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-black">{activity.title}</p>
                              <p className="text-xs text-slate-500">{activity.time}</p>
                            </div>
                          </div>
                          <span className="text-sm font-bold text-black">{activity.points}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Daily Challenge CTA */}
                <div className="rounded-lg p-6 border border-slate-200 bg-white text-center">
                  <div className="text-4xl mb-3">⚡</div>
                  <h3 className="font-bold text-lg mb-2 text-black">Daily Challenge</h3>
                  <p className="text-xs mb-4 text-slate-600">Complete today's coding and interview challenges</p>
                  <button
                    onClick={() => navigate('/daily-challenge')}
                    className="w-full py-2 rounded-lg font-semibold text-sm transition bg-black text-white hover:bg-slate-900"
                  >
                    Start Challenge →
                  </button>
                </div>

                {/* Overall Stats */}
                <div className="rounded-lg p-6 border border-slate-200 bg-white">
                  <h3 className="font-bold mb-4 text-black">Overall Stats</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Total Sessions</span>
                      <span className="font-bold text-black">{stats.totalSessions}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Total Points</span>
                      <span className="font-bold text-black">{stats.totalPoints}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-slate-600">Hours Spent</span>
                      <span className="font-bold text-black">{stats.hoursSpent}h</span>
                    </div>
                  </div>
                </div>

                {/* Leaderboard Quick View */}
                <button
                  onClick={() => navigate('/leaderboard')}
                  className="w-full rounded-lg p-4 border border-slate-200 bg-white text-left hover:shadow-md transition"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <FiAward className="text-black" />
                    <span className="font-bold text-black">Leaderboard</span>
                  </div>
                  <p className="text-xs text-slate-600">See where you stand</p>
                  <p className="text-sm font-bold mt-2 text-black">#{stats.rank}</p>
                </button>
              </div>
            </div>
            )}
          </div>
        </div>
      </div>
      <AIAssistant context="learning" />
    </div>
  );
}

export default LearningDashboard;
