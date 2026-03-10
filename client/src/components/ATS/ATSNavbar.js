import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBell, FiMessageSquare, FiPlus, FiChevronDown, FiSearch, FiMenu } from 'react-icons/fi';

export default function ATSNavbar({ user, onMenuToggle }) {
  const navigate = useNavigate();
  const [showProfile, setShowProfile] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-20 shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left: Logo and Menu Toggle */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuToggle}
            className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition"
          >
            <FiMenu size={24} className="text-slate-600" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-900">Guider ATS</h1>
            <p className="text-xs text-slate-500">Recruiting Platform</p>
          </div>
        </div>

        {/* Center: Search */}
        <div className="flex-1 max-w-md mx-4 hidden sm:flex">
          <div className="relative w-full">
            <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search jobs, candidates..."
              className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 bg-slate-50"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-3">
          {/* Notifications */}
          <button className="p-2 hover:bg-slate-100 rounded-lg relative group transition">
            <FiBell size={20} className="text-slate-600" />
            <span className="absolute top-1 right-1 inline-flex h-2 w-2 rounded-full bg-red-500"></span>
            <div className="hidden group-hover:block absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
              <div className="p-4">
                <p className="text-sm font-medium text-slate-900">Notifications</p>
                <div className="mt-2 space-y-2">
                  <div className="p-2 bg-cyan-50 rounded text-sm text-slate-700">
                    New application for Senior React Developer
                  </div>
                  <div className="p-2 bg-cyan-50 rounded text-sm text-slate-700">
                    Interview scheduled in 2 hours
                  </div>
                </div>
              </div>
            </div>
          </button>

          {/* Messages */}
          <button className="p-2 hover:bg-slate-100 rounded-lg relative transition">
            <FiMessageSquare size={20} className="text-slate-600" />
            <span className="absolute top-1 right-1 inline-flex h-2 w-2 rounded-full bg-red-500"></span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex items-center space-x-2 px-3 py-2 rounded-lg hover:bg-slate-100 transition"
            >
              <img
                src={user?.profilePicture || 'https://via.placeholder.com/32'}
                alt="profile"
                className="h-8 w-8 rounded-full object-cover"
              />
              <span className="text-sm font-medium text-slate-700 hidden sm:inline">{user?.name || 'User'}</span>
              <FiChevronDown size={16} className="text-slate-600" />
            </button>

            {showProfile && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-slate-200 z-50">
                <div className="p-4 border-b border-slate-200">
                  <p className="text-sm font-medium text-slate-900">{user?.name}</p>
                  <p className="text-xs text-slate-500">{user?.email}</p>
                </div>
                <div className="p-2 space-y-1">
                  <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded transition">
                    Profile Settings
                  </button>
                  <button className="w-full text-left px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 rounded transition">
                    Account Settings
                  </button>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded transition"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
