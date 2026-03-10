import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  FiBriefcase,
  FiUsers,
  FiArrowRight,
  FiSearch,
  FiCalendar,
  FiTrendingUp,
  FiSettings,
  FiX,
  FiBookmark,
  FiMail
} from 'react-icons/fi';

export default function ATSSidebar({ open, onClose }) {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: FiBriefcase, path: '/recruiter?tab=overview' },
    { id: 'myjobs', label: 'My Jobs', icon: FiBriefcase, path: '/recruiter?tab=myjobs' },
    { id: 'applicants', label: 'Applicants', icon: FiUsers, path: '/recruiter?tab=applicants' },
    { id: 'pipeline', label: 'Pipeline', icon: FiArrowRight, path: '/recruiter?tab=pipeline' },
    { id: 'candidates', label: 'Talent Pool', icon: FiSearch, path: '/recruiter?tab=candidates' },
    { id: 'saved', label: 'Saved Candidates', icon: FiBookmark, path: '/ats/saved-candidates' },
    { id: 'invites', label: 'My Invites', icon: FiMail, path: '/ats/invites' },
    { id: 'interviews', label: 'Interviews', icon: FiCalendar, path: '/recruiter?tab=interviews' },
    { id: 'analytics', label: 'Analytics', icon: FiTrendingUp, path: '/recruiter?tab=analytics' },
    { id: 'settings', label: 'Settings', icon: FiSettings, path: '/recruiter?tab=settings' }
  ];

  const getActiveId = () => {
    if (location.pathname.includes('/ats/saved-candidates')) return 'saved';
    if (location.pathname.includes('/ats/invites')) return 'invites';
    const params = new URLSearchParams(location.search);
    return params.get('tab') || 'overview';
  };

  const activeId = getActiveId();

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`${
          open ? 'translate-x-0' : '-translate-x-full'
        } fixed left-0 top-0 md:relative md:translate-x-0 w-64 h-screen bg-slate-900 text-white flex flex-col transition-transform duration-300 z-40 overflow-hidden`}
      >
        {/* Header */}
        {/* <div className="flex items-center justify-between p-6 border-b border-slate-700 flex-shrink-0">

          <button
            onClick={onClose}
            className="md:hidden p-1 hover:bg-slate-800 rounded-lg transition"
          >
            <FiX size={20} />
          </button>
        </div> */}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto space-y-1 p-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  navigate(item.path);
                  onClose();
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all ${
                  isActive
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon size={20} className="flex-shrink-0" />
                <span>{item.label}</span>
                {isActive && <div className="ml-auto w-2 h-2 bg-white rounded-full flex-shrink-0"></div>}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700 flex-shrink-0">
          <div className="p-3 bg-slate-800 rounded-lg border border-cyan-500/20">
            <p className="text-sm font-medium text-white mb-1">💡 Pro Tip</p>
            <p className="text-xs text-slate-300">
              Quick navigation with keyboard shortcuts
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
