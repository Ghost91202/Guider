import React, { useState, useEffect } from 'react';
import { useNavigate, Outlet, useLocation } from 'react-router-dom';
import {
  FiBook, FiCode, FiUsers, FiTarget, FiTrendingUp, FiAward,
  FiMenu, FiX, FiBriefcase, FiHome, FiSettings, FiLogOut, FiZap, FiBookOpen, FiCpu
} from 'react-icons/fi';

// @ts-ignore
function LearningDashboardLayout({ user }) {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const [sidebarOpen, setSidebarOpen] = useState(true);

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

  // Determine active section based on current route
  const getCurrentSection = () => {
    const path = location.pathname;
    if (path.includes('/career-intelligence')) return 'career';
    if (path.includes('/practice')) return 'practice';
    if (path.includes('/interview-questions')) return 'questions';
    if (path.includes('/mock-interviews')) return 'mock';
    if (path.includes('/experience-roadmaps')) return 'experience-roadmaps';
    if (path.includes('/roadmaps')) return 'roadmaps';
    if (path.includes('/performance')) return 'performance';
    if (path.includes('/leaderboard')) return 'leaderboard';
    if (path.includes('/daily-challenges')) return 'daily';
    if (path.includes('/whiteboard')) return 'whiteboard';
    if (path.includes('/study-plan')) return 'study';
    // AI routes
    if (path.includes('/ai-roadmap')) return 'ai-roadmap';
    if (path.includes('/ai-study-plan')) return 'ai-study-plan';
    if (path.includes('/ai-mock-interview')) return 'ai-mock-interview';
    if (path.includes('/ai-skill-gap')) return 'ai-skill-gap';
    return 'home';
  };

  const activeSection = getCurrentSection();

  // Sidebar menu items
  const sidebarMenuItems = [
    { id: 'home', label: 'Learning Home', icon: FiHome, path: '/learning-dashboard' },
    { id: 'career', label: 'Career Intelligence', icon: FiBriefcase, path: '/learning-dashboard/career-intelligence' },
    { id: 'roadmaps', label: 'Job Roadmaps', icon: FiTarget, path: '/learning-dashboard/roadmaps' },
    { id: 'experience-roadmaps', label: 'Experience Roadmaps', icon: FiTarget, path: '/learning-dashboard/experience-roadmaps' },
    { id: 'questions', label: 'Interview Questions', icon: FiBook, path: '/learning-dashboard/interview-questions' },
    { id: 'practice', label: 'Coding Practice', icon: FiCode, path: '/learning-dashboard/practice' },
    { id: 'mock', label: 'Mock Interviews', icon: FiUsers, path: '/learning-dashboard/mock-interviews' },
    { id: 'daily', label: 'Daily Challenges', icon: FiZap, path: '/learning-dashboard/daily-challenges' },
    { id: 'performance', label: 'Performance Tracker', icon: FiTrendingUp, path: '/learning-dashboard/performance' },
    { id: 'leaderboard', label: 'Leaderboard', icon: FiAward, path: '/learning-dashboard/leaderboard' },
    { id: 'study', label: 'Study Plan', icon: FiBookOpen, path: '/learning-dashboard/study-plan' },
    { id: 'whiteboard', label: 'Whiteboard', icon: FiCpu, path: '/whiteboard' },
    // AI Features Section
    { id: 'ai-header', label: '🤖 AI Features', icon: FiCpu, path: '', isHeader: true },
    { id: 'ai-roadmap', label: '🗺️ AI Roadmap Generator', icon: FiTarget, path: '/learning-dashboard/ai-roadmap' },
    { id: 'ai-study-plan', label: '📅 AI Study Plan', icon: FiBook, path: '/learning-dashboard/ai-study-plan' },
    { id: 'ai-mock-interview', label: '🎬 AI Mock Interview', icon: FiUsers, path: '/learning-dashboard/ai-mock-interview' },
    { id: 'ai-skill-gap', label: '🔍 Skill Gap Analyzer', icon: FiTrendingUp, path: '/learning-dashboard/ai-skill-gap' },
    { id: 'settings', label: 'Settings', icon: FiSettings, path: '/learning-dashboard/settings' }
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
        } bg-white border-r border-slate-200 transition-all duration-300 flex flex-col fixed md:relative h-screen z-40`}
      >
        {/* Sidebar Header */}
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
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
            const isActive = activeSection === item.id;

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
                  navigate(item.path);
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
        <div className="p-4 border-t border-slate-200 space-y-2">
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

        {/* Page Content - Renders nested routes here */}
        <div className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <Outlet context={{ user }} />
        </div>
      </div>
    </div>
  );
}

export default LearningDashboardLayout;
