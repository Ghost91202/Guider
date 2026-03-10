import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// Import page components
import DashboardOverview from './ATS/DashboardOverview';
import MyJobs from './ATS/MyJobs';
import Applicants from './ATS/Applicants';
import Pipeline from './ATS/Pipeline';
import Candidates from './ATS/Candidates';
import Interviews from './ATS/Interviews';
import Analytics from './ATS/Analytics';
import Settings from './ATS/Settings';

/**
 * Modern ATS Dashboard for Recruiters
 * Main page that switches between different views
 */
function ATSDashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Get user and check auth
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (!token || !storedUser) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(storedUser);

      // Check if recruiter
      if (parsedUser.role !== 'recruiter') {
        setLoading(false);
        return;
      }

      setUser(parsedUser);

      // Set active tab from URL query param
      const params = new URLSearchParams(location.search);
      const tab = params.get('tab') || 'overview';
      setActiveTab(tab);

      setLoading(false);
    } catch (err) {
      console.error('Auth error:', err);
      navigate('/login');
    }
  }, [location.search]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <div className="text-center">
          <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-cyan-600 animate-spin mb-4">
            <div className="h-8 w-8 border-4 border-cyan-200 border-t-blue-600 rounded-full"></div>
          </div>
          <p className="text-slate-600 font-medium">Loading ATS...</p>
        </div>
      </div>
    );
  }

  if (!user || user.role !== 'recruiter') {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <div className="text-center">
          <p className="text-2xl font-bold text-red-600 mb-2">Access Denied</p>
          <p className="text-slate-600 mb-4">You must be a recruiter to access this page</p>
          <button
            onClick={() => navigate('/login')}
            className="px-6 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {activeTab === 'overview' && <DashboardOverview />}
      {activeTab === 'myjobs' && <MyJobs />}
      {activeTab === 'applicants' && <Applicants />}
      {activeTab === 'pipeline' && <Pipeline />}
      {activeTab === 'candidates' && <Candidates />}
      {activeTab === 'interviews' && <Interviews />}
      {activeTab === 'analytics' && <Analytics />}
      {activeTab === 'settings' && <Settings />}
    </div>
  );
}

export default ATSDashboard;
