// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { FiMenu, FiX, FiHome, FiUser, FiFileText, FiBriefcase, FiBell, FiSettings, FiLogOut,
  FiSun, FiMoon, FiInbox, FiCheck, FiBookmark, FiActivity, FiAward, FiUserCheck } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

/**
 * CandidatePageWrapper - Wraps non-dashboard pages with the candidate dashboard sidebar
 * Used for /subscription, /job/:id, /company/:id, etc.
 */
export default function CandidatePageWrapper({ children, pageTitle = 'Page' }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDarkTheme, setIsDarkTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? JSON.parse(saved) : false;
  });
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [userProfile, setUserProfile] = useState({ name: '', title: '', profilePicture: '' });

  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  useEffect(() => {
    localStorage.setItem('theme', JSON.stringify(isDarkTheme));
    if (isDarkTheme) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkTheme]);

  useEffect(() => {
    if (token) {
      fetchUserProfile();
    }
  }, [token]);

  const fetchUserProfile = async () => {
    try {
      const res = await axios.get('/api/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUserProfile(res.data);
    } catch (err) {
      console.error('Error fetching profile:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = [
    { id: 'home', label: 'Dashboard Home', icon: FiHome, path: '/candidate-dashboard' },
    { id: 'profile', label: 'Profile Builder', icon: FiUser, path: '/candidate-dashboard' },
    { id: 'resume', label: 'Resume Manager', icon: FiFileText, path: '/candidate-dashboard' },
    { id: 'jobs', label: 'Job Search', icon: FiBriefcase, path: '/candidate-dashboard' },
    { id: 'applications', label: 'Applications', icon: FiCheck, path: '/candidate-dashboard' },
    { id: 'saved', label: 'Saved Jobs', icon: FiBookmark, path: '/candidate-dashboard' },
    { id: 'invitations', label: 'Invitations', icon: FiInbox, path: '/candidate-dashboard' },
    { id: 'recommendations', label: 'Recommendations', icon: FiAward, path: '/candidate-dashboard' },
    { id: 'recruiters', label: 'Recruiters', icon: FiUserCheck, path: '/candidate-dashboard' },
    { id: 'preferences', label: 'Settings', icon: FiSettings, path: '/candidate-dashboard' }
  ];

  return (
    <div className={`flex h-full min-h-screen ${isDarkTheme ? 'bg-slate-950' : 'bg-slate-50'} transition-colors duration-300`}>
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 fixed h-full z-40 overflow-y-auto`}
      >
        <div className="p-6 border-b border-slate-700 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold">Guider</h1>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-slate-700 rounded-lg transition"
          >
            {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>

        {sidebarOpen && (
          <div className="p-4 m-3 bg-slate-700 rounded-lg mb-6">
            <div className="flex items-center gap-3 mb-3">
              {userProfile && userProfile.profilePicture ? (
                <img
                  src={userProfile.profilePicture}
                  alt={userProfile.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-cyan-500 flex items-center justify-center">
                  <FiUser size={20} />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm truncate">{userProfile?.name || 'User'}</p>
                <p className="text-xs text-slate-300 truncate">{userProfile?.title || 'Job Seeker'}</p>
              </div>
            </div>
          </div>
        )}

        <nav className="space-y-2 p-4">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  pageTitle === item.label
                    ? 'bg-cyan-600 text-white'
                    : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
                title={!sidebarOpen ? item.label : ''}
              >
                <Icon size={20} className="flex-shrink-0" />
                {sidebarOpen && <span className="flex-1 text-left text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-700">
          <button
            onClick={handleLogout}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-slate-300 hover:bg-slate-700 hover:text-white transition ${
              !sidebarOpen && 'justify-center'
            }`}
          >
            <FiLogOut size={20} />
            {sidebarOpen && <span className="text-sm font-medium">Logout</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'ml-64' : 'ml-20'} flex-1 transition-all duration-300`}>
        <div className={`${isDarkTheme ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'} shadow-sm border-b sticky top-0 z-30 transition-colors duration-300`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <h2 className={`text-2xl font-bold ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
              {pageTitle}
            </h2>
            <button
              onClick={() => setIsDarkTheme(!isDarkTheme)}
              className={`p-2 rounded-lg transition ${isDarkTheme ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}
              title={isDarkTheme ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {isDarkTheme ? <FiSun size={20} /> : <FiMoon size={20} />}
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className={isDarkTheme ? 'dark' : ''}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
