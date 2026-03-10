// @ts-nocheck
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import ProfileSetup from './ProfileSetup';
import {
  FiHome, FiUser, FiFileText, FiBriefcase, FiBell, FiSettings, FiLogOut,
  FiMenu, FiX, FiPlus, FiStar, FiEye, FiDownload, FiEdit2, FiTrash2,
  FiChevronDown, FiSearch, FiCheck, FiClock, FiMapPin, FiDollarSign, FiAward,
  FiBookmark, FiActivity, FiUserCheck, FiAlertCircle, FiCheckCircle,
  FiSave, FiMessageSquare, FiPhone, FiMail, FiCalendar, FiTrendingUp, FiEyeOff, FiInbox
} from 'react-icons/fi';

// Premium feature components
import {
  ProfileBoost,
  ProfileViews as PremiumProfileViews,
  JobRecommendations,
  ResumeAnalysis
} from '../components/PremiumFeatures/CandidatePremiumFeatures';
import { NotificationsCenter } from '../components/PremiumFeatures/SubscriptionStatus';

function CandidateDashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [unreadNotifications, setUnreadNotifications] = useState(0);
  const [userProfile, setUserProfile] = useState({ name: '', title: '', profilePicture: '' });
  const [loading, setLoading] = useState(true);
  const [overviewData, setOverviewData] = useState({
    profileCompletion: 35,
    appliedJobs: 8,
    savedJobsCount: 5,
    profileViewsCount: 12,
    offersCount: 1
  });
  const [editingProfile, setEditingProfile] = useState(false);

  const handleProfileSaved = async (updatedUser) => {
    setUserProfile(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    // refresh overview stats since profile completion may change
    try {
      const res = await axios.get('/api/candidate-dashboard/overview', { headers: { Authorization: `Bearer ${token}` } });
      setOverviewData(res.data);
    } catch (err) {
      console.error('Error refreshing overview after profile save', err);
    }
    setEditingProfile(false);
  };
  const [savedJobs, setSavedJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [resumes, setResumes] = useState([]);
  const [jobAlerts, setJobAlerts] = useState([]);
  const [profileViews, setProfileViews] = useState([]);
  const [activity, setActivity] = useState([]);
  const [notificationsList, setNotificationsList] = useState([]);
  const [recommendations, setRecommendations] = useState({ recommendedForYou: [], similarJobs: [] });
  const [jobSearchResults, setJobSearchResults] = useState({ jobs: [], total: 0, pages: 0, currentPage: 1 });
  const [searchFilters, setSearchFilters] = useState({ keyword: '', location: '', workMode: 'All', jobType: '' });
  const [invitations, setInvitations] = useState([]);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchInitialData();
  }, [token]);

  // whenever user switches to profile or home section make sure data is up to date
  useEffect(() => {
    if (activeSection === 'profile' || activeSection === 'home') {
      // refresh profile and overview
      axios.get('/api/profile', { headers: { Authorization: `Bearer ${token}` } })
        .then(res => {
          setUserProfile(res.data);
          localStorage.setItem('user', JSON.stringify(res.data));
        })
        .catch(err => console.error('Error refreshing profile', err));
      axios.get('/api/candidate-dashboard/overview', { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setOverviewData(res.data))
        .catch(err => console.error('Error refreshing overview', err));
    }
    if (activeSection === 'applications') {
      axios.get('/api/candidate-dashboard/applications', { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setApplications(res.data.applications || []))
        .catch(err => console.error('Error refreshing applications', err));
    }
  }, [activeSection]);

  const fetchInitialData = async () => {
    try {
      const profileRes = await axios.get('/api/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUserProfile(profileRes.data);

      try {
        const overviewRes = await axios.get('/api/candidate-dashboard/overview', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setOverviewData(overviewRes.data);
      } catch (err) {
        console.error('Error fetching overview:', err);
      }

      try {
        const notifRes = await axios.get('/api/candidate-dashboard/notifications?unreadOnly=true&limit=5', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUnreadNotifications(notifRes.data.unreadCount || 0);
      } catch (err) {
        console.error('Error fetching notifications:', err);
      }

      // Fetch additional dashboard lists in parallel
      try {
        const headers = { headers: { Authorization: `Bearer ${token}` } };
        const [savedRes, appsRes, resumesRes, alertsRes, viewsRes, activityRes, notifsRes, recRes, invRes] = await Promise.all([
          axios.get('/api/candidate-dashboard/saved-jobs', headers),
          axios.get('/api/candidate-dashboard/applications', headers),
          axios.get('/api/candidate-dashboard/resumes', headers),
          axios.get('/api/candidate-dashboard/job-alerts', headers),
          axios.get('/api/candidate-dashboard/profile-views', headers),
          axios.get('/api/candidate-dashboard/activity?limit=20', headers),
          axios.get('/api/candidate-dashboard/notifications?limit=20', headers),
          axios.get('/api/candidate-dashboard/recommended-jobs', headers),
          axios.get('/api/candidate-dashboard/invitations', headers)
        ]);

        setSavedJobs(savedRes.data.savedJobs || savedRes.data || []);
        setApplications(appsRes.data.applications || appsRes.data || []);
        setResumes(resumesRes.data || []);
        setJobAlerts(alertsRes.data || []);
        setProfileViews(viewsRes.data.profileViews || viewsRes.data.profileViews || viewsRes.data.profileViews || viewsRes.data || []);
        setActivity(activityRes.data || []);
        setNotificationsList(notifsRes.data.notifications || []);
        setUnreadNotifications(notifsRes.data.unreadCount || unreadNotifications);
        setRecommendations({ recommendedForYou: recRes.data.recommendedForYou || [], similarJobs: recRes.data.similarJobs || [] });
        setInvitations(invRes.data.invitations || []);
      } catch (err) {
        console.error('Error fetching dashboard lists:', err);
      }

      setLoading(false);
    } catch (err) {
      console.error('Error fetching initial data:', err);
      setLoading(false);
    }
  };

  // ---------- Action handlers ----------
  const saveJob = async (jobId) => {
    try {
      await axios.post(`/api/candidate-dashboard/saved-jobs/${jobId}`, {}, { headers: { Authorization: `Bearer ${token}` } });
      // refresh saved jobs
      const res = await axios.get('/api/candidate-dashboard/saved-jobs', { headers: { Authorization: `Bearer ${token}` } });
      setSavedJobs(res.data.savedJobs || []);
      setOverviewData(d => ({ ...d, savedJobsCount: (res.data.total || res.data.savedJobs?.length || d.savedJobsCount) }));
    } catch (err) {
      console.error('Error saving job:', err);
      alert(err.response?.data?.message || 'Unable to save job');
    }
  };

  const removeSavedJob = async (jobId) => {
    try {
      await axios.delete(`/api/candidate-dashboard/saved-jobs/${jobId}`, { headers: { Authorization: `Bearer ${token}` } });
      setSavedJobs(s => s.filter(x => String(x.job._id || x.jobId) !== String(jobId)));
      setOverviewData(d => ({ ...d, savedJobsCount: Math.max(0, (d.savedJobsCount || 1) - 1) }));
    } catch (err) {
      console.error('Error removing saved job:', err);
      alert('Unable to remove saved job');
    }
  };

  const applyToJob = async (jobId) => {
    try {
      await axios.post(`/api/applications/${jobId}/apply`, {}, { headers: { Authorization: `Bearer ${token}` } });
      // refresh applications
      const res = await axios.get('/api/candidate-dashboard/applications', { headers: { Authorization: `Bearer ${token}` } });
      setApplications(res.data.applications || []);
      setOverviewData(d => ({ ...d, appliedJobs: (d.appliedJobs || 0) + 1 }));
      alert('Applied successfully');
    } catch (err) {
      console.error('Error applying to job:', err);
      alert(err.response?.data?.message || 'Unable to apply');
    }
  };

  const setDefaultResume = async (resumeId) => {
    try {
      await axios.put(`/api/candidate-dashboard/resumes/${resumeId}/default`, {}, { headers: { Authorization: `Bearer ${token}` } });
      const res = await axios.get('/api/candidate-dashboard/resumes', { headers: { Authorization: `Bearer ${token}` } });
      setResumes(res.data || []);
    } catch (err) {
      console.error('Error setting default resume:', err);
    }
  };

  const deleteResume = async (resumeId) => {
    try {
      await axios.delete(`/api/candidate-dashboard/resumes/${resumeId}`, { headers: { Authorization: `Bearer ${token}` } });
      setResumes(r => r.filter(x => String(x._id) !== String(resumeId)));
    } catch (err) {
      console.error('Error deleting resume:', err);
    }
  };

  const uploadResume = async (file) => {
    try {
      // Backend expects fileName and fileUrl in body; for now upload a reference URL
      const fileUrl = URL.createObjectURL(file);
      const body = { fileName: file.name, fileUrl, uploadedAt: new Date(), resumeStrengthScore: 60 };
      const res = await axios.post('/api/candidate-dashboard/resumes', body, { headers: { Authorization: `Bearer ${token}` } });
      setResumes(r => [res.data.resume, ...r]);
      alert('Resume uploaded (reference). For production, integrate real file storage.');
    } catch (err) {
      console.error('Error uploading resume:', err);
      alert('Unable to upload resume');
    }
  };

  const markNotificationRead = async (id) => {
    try {
      await axios.put(`/api/candidate-dashboard/notifications/${id}/read`, {}, { headers: { Authorization: `Bearer ${token}` } });
      setNotificationsList(n => n.map(x => x._id === id ? { ...x, isRead: true } : x));
      setUnreadNotifications(c => Math.max(0, c - 1));
    } catch (err) {
      console.error('Error marking notification read:', err);
    }
  };

  const markAllNotificationsRead = async () => {
    try {
      await axios.put('/api/candidate-dashboard/notifications/read-all', {}, { headers: { Authorization: `Bearer ${token}` } });
      setNotificationsList(n => n.map(x => ({ ...x, isRead: true })));
      setUnreadNotifications(0);
    } catch (err) {
      console.error('Error marking all notifications read:', err);
    }
  };

  const createJobAlert = async (data) => {
    try {
      const res = await axios.post('/api/candidate-dashboard/job-alerts', data, { headers: { Authorization: `Bearer ${token}` } });
      setJobAlerts(j => [res.data.jobAlert, ...j]);
    } catch (err) {
      console.error('Error creating job alert:', err);
    }
  };

  const updatePreferences = async (prefs) => {
    try {
      const res = await axios.put('/api/candidate-dashboard/preferences', prefs, { headers: { Authorization: `Bearer ${token}` } });
      alert('Preferences updated');
    } catch (err) {
      console.error('Error updating preferences:', err);
    }
  };

  const searchJobs = async (page = 1) => {
    try {
      const q = new URLSearchParams({
        keyword: searchFilters.keyword,
        location: searchFilters.location,
        workMode: searchFilters.workMode === 'All' ? '' : searchFilters.workMode,
        jobType: searchFilters.jobType || '',
        page,
        limit: 10
      }).toString();
      const res = await axios.get(`/api/candidate-dashboard/jobs/search?${q}`, { headers: { Authorization: `Bearer ${token}` } });
      setJobSearchResults({ jobs: res.data.jobs || [], total: res.data.total || 0, pages: res.data.pages || 0, currentPage: res.data.currentPage || page });
    } catch (err) {
      console.error('Error searching jobs:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  // Render Dashboard Home
  const renderDashboardHome = () => (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Welcome back, {userProfile.name?.split(' ')[0] || 'Candidate'}</h2>
        <p className="text-slate-600 mt-1">Track your job search progress and career growth</p>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {/* Profile completion card */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-slate-600 text-sm font-medium">Profile Completion</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{overviewData.profileCompletion}%</p>
            </div>
            <div className="p-3 rounded-lg bg-cyan-50 border border-cyan-200">
              <FiUser className="text-cyan-600" size={24} />
            </div>
          </div>
          <div className="mt-4 h-1.5 rounded-full overflow-hidden bg-slate-200">
            <div className="h-full bg-gradient-to-r from-cyan-500 to-cyan-600 transition-all" style={{ width: `${overviewData.profileCompletion}%` }}></div>
          </div>
        </div>

        {/* Jobs applied card */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-slate-600 text-sm font-medium">Jobs Applied</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{overviewData.appliedJobs}</p>
            </div>
            <div className="p-3 rounded-lg bg-cyan-50 border border-cyan-200">
              <FiBriefcase className="text-cyan-600" size={24} />
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3">→ Continue building momentum</p>
        </div>

        {/* Saved Jobs card */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-slate-600 text-sm font-medium">Saved Jobs</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{overviewData.savedJobsCount}</p>
            </div>
            <div className="p-3 rounded-lg bg-cyan-50 border border-cyan-200">
              <FiBookmark className="text-cyan-600" size={24} />
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3">→ Review and apply</p>
        </div>

        {/* Profile Views card */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-slate-600 text-sm font-medium">Profile Views</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{overviewData.profileViewsCount}</p>
            </div>
            <div className="p-3 rounded-lg bg-cyan-50 border border-cyan-200">
              <FiEye className="text-cyan-600" size={24} />
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3">Last 30 days</p>
        </div>

        {/* Offers card */}
        <div className="bg-white rounded-lg p-6 border border-slate-200 hover:border-cyan-400 transition-all duration-300 hover:shadow-lg">
          <div className="flex items-start justify-between mb-4">
            <div>
              <p className="text-slate-600 text-sm font-medium">Total Offers</p>
              <p className="text-3xl font-bold text-slate-900 mt-2">{overviewData.offersCount}</p>
            </div>
            <div className="p-3 rounded-lg bg-cyan-50 border border-cyan-200">
              <FiCheckCircle className="text-cyan-600" size={24} />
            </div>
          </div>
          <p className="text-xs text-slate-500 mt-3">→ Pending review</p>
        </div>
      </div>

      {/* Premium Trial Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-xl p-8 border border-cyan-500/20 text-white shadow-lg">
        <div className="flex items-center justify-between gap-8">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-2">⚡ Try Premium Free for 7 Days</h2>
            <p className="text-slate-300 mb-4">
              Unlock advanced features: Auto Apply, Smart Recommendations, Profile Boost, and more
            </p>
            <button className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white font-semibold rounded-lg transition-colors duration-200">
              Start Free Trial
            </button>
          </div>
          <div className="hidden lg:grid grid-cols-2 gap-6 text-right text-slate-300">
            <div>
              <p className="text-2xl font-bold text-cyan-400">7</p>
              <p className="text-xs">Days Free</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-400">0</p>
              <p className="text-xs">Credit Card</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-400">∞</p>
              <p className="text-xs">Features</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-400">✓</p>
              <p className="text-xs">Cancel Anytime</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* notifications center */}
        <div className="lg:col-span-3 mb-6">
          <NotificationsCenter userToken={token} />
        </div>

        <div className="lg:col-span-2 bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <div className="pb-6 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Recommended For You</h3>
              <p className="text-sm text-slate-600 mt-0.5">Jobs matching your profile</p>
            </div>
            <button onClick={() => setActiveSection('recommendations')} className="text-cyan-600 text-sm hover:text-cyan-700 font-semibold">
              View All →
            </button>
          </div>
          <div className="mt-6">
            <JobRecommendations userToken={token} />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
          <div className="pb-6 border-b border-slate-200">
            <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
          </div>
          <div className="mt-6 space-y-3 max-h-96 overflow-y-auto">
            {activity.length === 0 && (
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-slate-600 text-sm">
                No recent activity
              </div>
            )}
            {activity.slice(0,5).map((act, idx) => {
              return (
                <div key={act._id || idx} className="flex gap-3 pb-3 border-b border-slate-100 last:border-b-0">
                  <div className="p-2 rounded bg-cyan-50 border border-cyan-200 h-fit">
                    <FiActivity className="text-cyan-600" size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-slate-900">{act.activityType || act.description}</p>
                    <p className="text-xs text-slate-500 mt-1">{new Date(act.createdAt || act.timestamp).toLocaleString()}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Premium candidate widgets - all features now free */}
      <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm mb-6">
        <div>
          <ProfileBoost userToken={token} onBoostActivated={fetchInitialData} />
        </div>
      </div>
      <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm mb-6">
        <div>
          <ResumeAnalysis userToken={token} />
        </div>
      </div>
      <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm mb-6">
        <div>
          <PremiumProfileViews userToken={token} />
        </div>
      </div>
      <div className="bg-white rounded-lg p-6 border border-slate-200 shadow-sm">
        <div className="pb-6 border-b border-slate-200">
          <h3 className="text-lg font-bold text-slate-900">Recent Applications</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Job Position</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Company</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Applied Date</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.length === 0 && (
              <tr>
                <td colSpan={4} className="px-6 py-4 text-center text-slate-500">No recent applications.</td>
              </tr>
            )}
            {applications.slice(0,5).map((app) => (
              <tr key={app._id || app.id} className="border-b border-slate-200 hover:bg-slate-50">
                <td className="px-6 py-4 text-sm font-medium text-slate-900">{app.jobId?.title || app.position || '—'}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{app.jobId?.company?.name || app.company || '—'}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{new Date(app.appliedAt || app.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    app.status === 'interview' ? 'bg-green-100 text-green-800' :
                    app.status === 'shortlisted' ? 'bg-cyan-100 text-cyan-800' :
                    'bg-slate-100 text-slate-800'
                  }`}>
                    {(app.status || '').charAt(0).toUpperCase() + (app.status || '').slice(1)}
                  </span>
                </td>
              </tr>
            ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  // Render Profile Builder
  const renderProfileBuilder = () => {
    if (editingProfile) {
      // show full profile form
      return <ProfileSetup onSave={handleProfileSaved} />;
    }

    // compute which parts are done based on the fetched profile
    const basicDone = !!(userProfile.name || userProfile.title || userProfile.profilePicture);
    const aboutDone = !!userProfile.bio;
    const expDone = userProfile.experience && userProfile.experience.length > 0;
    const eduDone = userProfile.education && userProfile.education.length > 0;
    const skillsDone = userProfile.skills && userProfile.skills.length > 0;
    const certDone = userProfile.certifications && userProfile.certifications.length > 0;

    const sections = [
      { name: 'Basic Information', desc: 'Profile photo, name, headline', icon: FiUser, color: 'blue', completed: basicDone },
      { name: 'About Section', desc: 'Professional summary & career highlights', icon: FiFileText, color: 'purple', completed: aboutDone },
      { name: 'Experience', desc: 'Your work history & achievements', icon: FiBriefcase, color: 'green', completed: expDone },
      { name: 'Education', desc: 'Degree, college, graduation year', icon: FiAward, color: 'orange', completed: eduDone },
      { name: 'Skills', desc: 'Add skills with years of experience', icon: FiTrendingUp, color: 'red', completed: skillsDone },
      { name: 'Certifications', desc: 'Professional credentials & licenses', icon: FiCheck, color: 'yellow', completed: certDone }
    ];

    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold">Profile Builder</h2>
              <p className="text-cyan-100 mt-2">Complete your professional profile to increase visibility with recruiters</p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{overviewData.profileCompletion}%</div>
              <p className="text-cyan-100">Complete</p>
            </div>
          </div>
          <div className="mt-6 h-3 bg-cyan-700 rounded-full overflow-hidden">
            <div className="h-full bg-white transition-all" style={{ width: `${overviewData.profileCompletion}%` }}></div>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => setEditingProfile(true)}
            className="bg-white border border-cyan-600 text-cyan-600 px-4 py-2 rounded-lg hover:bg-cyan-50"
          >
            Edit Profile
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sections.map((section, idx) => {
            const Icon = section.icon;
            return (
              <div key={idx} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`p-3 bg-${section.color}-100 rounded-lg`}>
                        <Icon className={`text-${section.color}-600`} size={20} />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">{section.name}</h3>
                        <p className="text-sm text-slate-600">{section.desc}</p>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setEditingProfile(true)}
                    className="text-cyan-600 hover:bg-cyan-50 p-2 rounded-lg transition"
                  >
                    <FiEdit2 size={18} />
                  </button>
                </div>
                <div className="mt-4 pb-2 border-t border-slate-200 pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-600">Status:</span>
                    <span className={`${section.completed ? 'text-green-600 font-medium' : 'text-slate-500'}`}>
                      {section.completed ? '✓ Completed' : 'Pending'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Render Resume Manager
  const renderResumeManager = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900">Resume Manager</h2>
          <p className="text-slate-600 mt-2">Upload and manage your resumes for job applications</p>
        </div>

        <div className="p-6 border-b border-slate-200">
          <div className="p-8 border-2 border-dashed border-slate-300 rounded-lg hover:border-cyan-500 hover:bg-cyan-50 transition text-center">
            <FiFileText size={40} className="mx-auto text-slate-400 mb-3" />
            <h3 className="font-semibold text-slate-900 mb-1">Upload New Resume</h3>
            <p className="text-sm text-slate-600 mb-4">Drag and drop or click to browse (PDF, DOC, DOCX)</p>
            <button className="px-6 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-medium transition">
              Browse Files
            </button>
          </div>
        </div>

          <div className="p-6">
          <h3 className="font-bold text-slate-900 mb-4">Your Resumes</h3>
          <div className="space-y-3">
            {resumes.length === 0 && (
              <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">No resumes uploaded yet.</div>
            )}
            {resumes.map((resume, idx) => (
              <div key={resume._id || idx} className="p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition border border-slate-200">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-100 rounded-lg">
                    <FiFileText className="text-cyan-600" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-slate-900">{resume.fileName}</h4>
                      {resume.isDefault && <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">Default</span>}
                    </div>
                    <p className="text-sm text-slate-600 mt-1">Uploaded {new Date(resume.uploadedAt || resume.createdAt || Date.now()).toLocaleDateString()}</p>
                    <div className="mt-3 flex items-center gap-2">
                      <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden max-w-xs">
                        <div className="h-full bg-green-500" style={{ width: `${resume.resumeStrengthScore || 60}%` }}></div>
                      </div>
                      <span className="text-sm font-medium text-slate-700">Resume Score: {resume.resumeStrengthScore || 60}%</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {!resume.isDefault && (
                      <button onClick={() => setDefaultResume(resume._id)} className="p-2 text-cyan-600 hover:bg-cyan-100 rounded-lg transition" title="Set as default">
                        <FiCheck size={18} />
                      </button>
                    )}
                    <button onClick={() => window.open(resume.fileUrl || '#', '_blank')} className="p-2 text-cyan-600 hover:bg-cyan-100 rounded-lg transition" title="Preview">
                      <FiEye size={18} />
                    </button>
                    <button onClick={() => window.open(resume.fileUrl || '#', '_blank')} className="p-2 text-cyan-600 hover:bg-cyan-100 rounded-lg transition" title="Download">
                      <FiDownload size={18} />
                    </button>
                    <button onClick={() => deleteResume(resume._id)} className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition" title="Delete">
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Render Job Search Center
  const renderJobSearchCenter = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-2xl font-bold text-slate-900">Job Search Center</h2>
          <p className="text-slate-600 mt-2">Find and apply to jobs matching your profile</p>
        </div>

        <div className="p-6 border-b border-slate-200 bg-slate-50">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Job Title / Skills</label>
              <input value={searchFilters.keyword} onChange={e => setSearchFilters(s => ({ ...s, keyword: e.target.value }))} type="text" placeholder="React, JavaScript..." className="w-full px-4 py-2 border border-slate-300 roundedlg focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Location</label>
              <input value={searchFilters.location} onChange={e => setSearchFilters(s => ({ ...s, location: e.target.value }))} type="text" placeholder="City or Remote" className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Work Mode</label>
              <select value={searchFilters.workMode} onChange={e => setSearchFilters(s => ({ ...s, workMode: e.target.value }))} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500">
                <option>All</option>
                <option>Remote</option>
                <option>Hybrid</option>
                <option>On-site</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Job Type</label>
              <select value={searchFilters.jobType} onChange={e => setSearchFilters(s => ({ ...s, jobType: e.target.value }))} className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500">
                <option value="">All</option>
                <option>Full-time</option>
                <option>Part-time</option>
                <option>Contract</option>
              </select>
            </div>
            <div className="flex items-end">
              <button onClick={() => searchJobs()} className="w-full px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-medium transition flex items-center justify-center gap-2">
                <FiSearch size={18} /> Search
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-3">
          {jobSearchResults.jobs.length === 0 && (
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">No jobs found. Try different filters.</div>
          )}
          {jobSearchResults.jobs.map(job => (
            <div key={job._id} className="p-4 bg-slate-50 rounded-lg hover:shadow-md transition border border-slate-200">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Link to={`/job/${job._id}`} className="font-bold text-slate-900 hover:underline">
                      {job.title}
                    </Link>
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full font-medium">{Math.round((job.match || 75))}% match</span>
                  </div>
                  <p className="text-sm text-slate-600">
                    {job.company?.name ? (
                      <Link to={`/company/${job.company._id}`} className="hover:underline">
                        {job.company.name}
                      </Link>
                    ) : job.company}
                  </p>
                  <div className="flex items-center gap-4 mt-2 text-xs text-slate-500 flex-wrap">
                    <span className="flex items-center gap-1"><FiMapPin size={14} /> {job.location}</span>
                    <span className="flex items-center gap-1"><FiDollarSign size={14} /> {job.salary || '—'}</span>
                    <span className="flex items-center gap-1"><FiBriefcase size={14} /> {job.jobType || '—'}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => saveJob(job._id)} className="p-2 text-yellow-600 hover:bg-yellow-100 rounded-lg transition" title="Save job">
                    <FiStar size={18} />
                  </button>
                  <button onClick={() => applyToJob(job._id)} className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 text-sm font-medium transition">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Minimal versions of other sections
  const renderApplicationTracker = () => (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200">
      <div className="p-6 border-b border-slate-200 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Application Tracker</h2>
        <button onClick={() => navigate('/job-tracker')} className="text-cyan-600 text-sm hover:underline">
          View All →
        </button>
      </div>
      <div className="p-6 space-y-3">
        {applications.length === 0 && (
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">No applications yet.</div>
        )}
        {applications.map((app) => (
          <div key={app._id || app.id} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-slate-900">
                  {app.jobId?._id ? (
                    <Link to={`/job/${app.jobId._id}`} className="hover:underline">
                      {app.jobId.title}
                    </Link>
                  ) : (
                    app.jobId?.title || app.position || '—'
                  )}
                </h4>
                <p className="text-sm text-slate-600">
                  {app.jobId?.company?.name ? (
                    <Link to={`/company/${app.jobId.company._id}`} className="hover:underline">
                      {app.jobId.company.name}
                    </Link>
                  ) : app.company || '—'}
                </p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                app.status === 'interview' ? 'bg-green-100 text-green-800' : app.status === 'shortlisted' ? 'bg-cyan-100 text-cyan-800' : 'bg-slate-100 text-slate-800'
              }`}>{(app.status || '').charAt(0).toUpperCase() + (app.status || '').slice(1)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSavedJobs = () => (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Saved Jobs</h2>
      <div className="space-y-3">
        {savedJobs.length === 0 && (
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">You have no saved jobs.</div>
        )}
        {savedJobs.map((sj) => {
          const job = sj.job || sj.jobId || sj.job || {};
          return (
            <div key={sj._id || job._id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-slate-900">
                  <Link to={`/job/${job._id || job.id}`} className="hover:underline">
                    {job.title || job.name}
                  </Link>
                </h4>
                <p className="text-sm text-slate-600">
                  {job.company?.name ? (
                    <Link to={`/company/${job.company._id}`} className="hover:underline">
                      {job.company.name}
                    </Link>
                  ) : job.company || ''}
                </p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => applyToJob(job._id || job.id)} className="px-4 py-2 bg-cyan-600 text-white rounded-lg text-sm font-medium">Apply</button>
                <button onClick={() => removeSavedJob(job._id || job.id)} className="px-3 py-2 border border-slate-300 rounded-lg text-sm">Remove</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderJobRecommendations = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-8">
        <h2 className="text-3xl font-bold">Recommended For You</h2>
        <p className="text-purple-100 mt-2">Jobs matched based on your skills and profile</p>
      </div>

      {/* Auto Apply CTA */}
      <div className={`'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200' rounded-lg shadow-md border p-6`}>
        <h3 className={`text-lg font-bold mb-2 'text-yellow-900'`}>⚡ Pro Tip: Enable Auto Apply</h3>
        <p className={`mb-4 'text-yellow-800'`}>
          Save hours by automatically applying to jobs that match your criteria. Available with Premium subscription.
        </p>
        <a href="/subscription" className={`inline-block px-6 py-2 rounded-lg font-semibold transition 'bg-yellow-500 hover:bg-yellow-600 text-white'`}>
          Upgrade to Premium
        </a>
      </div>

      <div className={`'bg-white border-slate-200' rounded-lg shadow-sm border p-6`}>
        <div className="space-y-3">
          {recommendations.recommendedForYou.length === 0 && (
            <div className={`p-4 rounded-lg border 'bg-slate-50 border-slate-200'`}>
              <p className='text-slate-600'>No recommendations yet.</p>
            </div>
          )}
          {recommendations.recommendedForYou.map(job => (
            <div key={job._id} className="p-4 rounded-lg border bg-slate-50 border-slate-200 hover:bg-slate-100 transition">
              <h4 className={`font-semibold 'text-slate-900'`}>{job.title}</h4>
              <p className={`text-sm 'text-slate-600'`}>{job.company?.name || job.company}</p>
              <div className="mt-2">
                <button onClick={() => applyToJob(job._id)} className="px-3 py-1 bg-cyan-600 text-white rounded text-sm hover:bg-cyan-700 transition">Apply</button>
                <button onClick={() => saveJob(job._id)} className="ml-2 px-3 py-1 rounded text-sm transition border border-slate-300 text-slate-600 hover:bg-slate-200">Save</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderRecruiterInteractions = () => (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <h2 className="text-2xl font-bold text-slate-900 mb-6">Recruiter Interactions</h2>
      <div className="space-y-3">
        {profileViews.length === 0 && (
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">No recent recruiter views.</div>
        )}
        {profileViews.map(view => (
          <div key={view._id || view.recruiterId} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
            <h4 className="font-semibold text-slate-900">{view.recruiterName || view.recruiterId?.name}</h4>
            <p className="text-sm text-slate-600">{view.recruiterCompany || view.recruiterId?.companyName} • {view.recruiterRole || ''}</p>
            <p className="text-xs text-slate-500 mt-2">Viewed your profile {new Date(view.viewedAt || view.createdAt).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderJobAlerts = () => (
    <div className="space-y-6">
      <div className="bg-cyan-50 rounded-lg shadow-sm border border-slate-200 p-6">
        <h3 className="font-bold text-slate-900 mb-4">Create New Job Alert</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <input type="text" placeholder="Keywords" className="px-4 py-2 border border-slate-300 rounded-lg" />
          <input type="text" placeholder="Location" className="px-4 py-2 border border-slate-300 rounded-lg" />
          <select className="px-4 py-2 border border-slate-300 rounded-lg">
            <option>Daily</option>
            <option>Weekly</option>
          </select>
          <button className="px-4 py-2 bg-cyan-600 text-white rounded-lg font-medium flex items-center justify-center gap-2">
            <FiPlus size={18} /> Create
          </button>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
        <h3 className="font-bold text-slate-900 mb-4">Your Active Alerts</h3>
        <div className="space-y-3">
          {jobAlerts.length === 0 && (
            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">No active alerts.</div>
          )}
          {jobAlerts.map(a => (
            <div key={a._id} className="p-4 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="font-semibold text-slate-900">{a.keywords || a.name}</h4>
                <p className="text-sm text-slate-600">{(a.locations && a.locations.join(', ')) || a.locations || 'Any'} • {a.frequency || 'Daily'}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-600">{a.matchCount || '-' } jobs</span>
                <button onClick={() => { /* TODO: edit alert */ }} className="px-3 py-1 border rounded">Edit</button>
                <button onClick={async () => {
                  try { await axios.delete(`/api/candidate-dashboard/job-alerts/${a._id}`, { headers: { Authorization: `Bearer ${token}` } }); setJobAlerts(js => js.filter(x=>x._id!==a._id)); } catch(e){console.error(e)}
                }} className="px-3 py-1 border rounded">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderNotifications = () => (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200">
      <div className="p-6 border-b border-slate-200 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-900">Notifications</h2>
        <button onClick={markAllNotificationsRead} className="px-4 py-2 border border-slate-300 rounded-lg text-sm font-medium">Mark All as Read</button>
      </div>
      <div className="p-6 space-y-3">
        {notificationsList.length === 0 && (
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">No notifications.</div>
        )}
        {notificationsList.map((notif) => (
          <div key={notif._id} className={`p-4 rounded-lg border ${notif.isRead ? 'border-slate-200 bg-white' : 'bg-slate-50 border-slate-200'}`}>
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-slate-900">{notif.title}</h4>
                <p className="text-sm text-slate-600 mt-1">{notif.message}</p>
                <p className="text-xs text-slate-500 mt-2">{new Date(notif.createdAt).toLocaleString()}</p>
              </div>
              <div className="flex items-start gap-2">
                {!notif.isRead && <button onClick={() => markNotificationRead(notif._id)} className="px-3 py-1 border rounded text-sm">Mark read</button>}
                {notif.actionUrl && <a href={notif.actionUrl} className="px-3 py-1 bg-cyan-600 text-white rounded text-sm">View</a>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderActivityTimeline = () => (
    <div className="bg-white rounded-lg shadow-sm border border-slate-200">
      <div className="p-6 border-b border-slate-200">
        <h2 className="text-2xl font-bold text-slate-900">Activity Timeline</h2>
      </div>
      <div className="p-6 space-y-6">
        {activity.length === 0 && (
          <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">No recent activity.</div>
        )}
        {activity.map((act) => (
          <div key={act._id || act.id} className="pb-6 border-b border-slate-200 last:border-b-0">
            <h4 className="font-semibold text-slate-900">{act.activityType || act.action || act.description}</h4>
            <p className="text-sm text-slate-600 mt-1">{act.description || (act.metadata && act.metadata.jobTitle) || ''}</p>
            <p className="text-xs text-slate-500 mt-2">{new Date(act.createdAt || act.timestamp || Date.now()).toLocaleString()}</p>
          </div>
        ))}
      </div>
    </div>
  );

  const renderInvitations = () => (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg p-8">
        <h2 className="text-3xl font-bold">Job Invitations</h2>
        <p className="text-purple-100 mt-2">Recruiters have invited you to apply for these positions</p>
      </div>

      {invitations.length === 0 ? (
        <div className={`'bg-white border-slate-200' rounded-lg shadow-sm border p-8 text-center`}>
          <FiInbox size={48} className="mx-auto mb-4 text-slate-300" />
          <p className="text-lg text-slate-500">No invitations yet</p>
          <p className={`text-sm mt-2 'text-slate-500'`}>When recruiters invite you to apply, they'll appear here</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {invitations.map((invitation) => (
            <div key={invitation._id} className={`'bg-white border-slate-200' rounded-lg shadow-sm border p-6 hover:shadow-md transition`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className={`font-bold text-lg 'text-slate-900'`}>
                      {invitation.jobId?.title || 'Position'}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      invitation.status === 'accepted' ? 'bg-green-100 text-green-800' :
                      invitation.status === 'rejected' ? 'bg-red-100 text-red-800' :
                      'bg-cyan-100 text-cyan-800'
                    }`}>
                      {(invitation.status || 'pending').charAt(0).toUpperCase() + (invitation.status || 'pending').slice(1)}
                    </span>
                  </div>
                  <p className={`font-medium 'text-slate-600'`}>
                    {invitation.fromName || 'A Recruiter'} ({invitation.jobId?.company?.name || 'Company'})
                  </p>
                  {invitation.message && (
                    <p className={`text-sm mt-2 'text-slate-600'`}>{invitation.message}</p>
                  )}
                  <div className={`flex items-center gap-4 mt-3 text-sm 'text-slate-500'`}>
                    <span className="flex items-center gap-1">
                      <FiCalendar size={14} />
                      {new Date(invitation.sentAt).toLocaleDateString()}
                    </span>
                    {invitation.expiresAt && (
                      <span className="flex items-center gap-1">
                        <FiAlertCircle size={14} />
                        Expires {new Date(invitation.expiresAt).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
                {invitation.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => acceptInvitation(invitation._id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => rejectInvitation(invitation._id)}
                      className="px-4 py-2 border border-slate-300 text-slate-700 hover:bg-slate-50 rounded-lg font-medium transition"
                    >
                      Decline
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const acceptInvitation = async (invitationId) => {
    try {
      await axios.post(
        `/api/candidate-dashboard/invitations/${invitationId}/accept`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setInvitations(inv => inv.map(i => i._id === invitationId ? { ...i, status: 'accepted' } : i));
      alert('Invitation accepted!');
    } catch (err) {
      console.error('Error accepting invitation:', err);
      alert('Unable to accept invitation');
    }
  };

  const rejectInvitation = async (invitationId) => {
    try {
      await axios.post(
        `/api/candidate-dashboard/invitations/${invitationId}/reject`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setInvitations(inv => inv.map(i => i._id === invitationId ? { ...i, status: 'rejected' } : i));
      alert('Invitation declined');
    } catch (err) {
      console.error('Error declining invitation:', err);
      alert('Unable to decline invitation');
    }
  };

  const renderPreferences = () => (
    <div className="space-y-6">
      {/* Trial & Subscription Section */}
      <div className={`'bg-gradient-to-r from-purple-600 to-blue-600 border-purple-400' rounded-lg shadow-md p-6 text-white border`}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-2xl font-bold">🎯 Premium Features</h3>
            <p className="text-purple-100 mt-1">Upgrade your job search experience</p>
          </div>
          <a href="/subscription" className="px-6 py-2 bg-yellow-400 hover:bg-yellow-300 text-purple-900 font-bold rounded-lg transition">
            View Plans
          </a>
        </div>
      </div>

      {/* Free Trial Option */}
      <div className={`'bg-white border-slate-200' rounded-lg shadow-sm border p-6`}>
        <h3 className={`text-xl font-bold mb-4 'text-slate-900'`}>🎁 Free Trial</h3>
        <p className={`mb-4 'text-slate-600'`}>
          Get access to premium features for 7 days absolutely free. No credit card required!
        </p>
        <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:shadow-lg font-semibold transition">
          Activate Free Trial
        </button>
        <p className={`text-sm mt-3 'text-slate-500'`}>
          ✓ Full access to auto apply feature
          <br />✓ Advanced job recommendations
          <br />✓ Profile boost & visibility
        </p>
      </div>

      {/* Auto Apply Feature */}
      <div className={`'bg-white border-slate-200' rounded-lg shadow-sm border p-6`}>
        <h3 className={`text-xl font-bold mb-4 'text-slate-900'`}>⚙️ Auto Apply Settings</h3>
        <div className="space-y-4">
          <div className={`p-4 rounded-lg border 'bg-slate-50 border-slate-200'`}>
            <label className="flex items-center justify-between">
              <span className="text-slate-900">
                Enable Auto Apply
                <span className="text-xs ml-2 px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full">Premium</span>
              </span>
              <input type="checkbox" className="w-4 h-4 text-cyan-600 rounded" disabled />
            </label>
            <p className={`text-sm mt-2 'text-slate-600'`}>
              Automatically apply to jobs matching your preferences
            </p>
          </div>

          <div className={`p-4 rounded-lg border 'bg-slate-50 border-slate-200'`}>
            <label className="flex items-center justify-between mb-3">
              <span className="text-slate-900">Target Locations</span>
            </label>
            <input type="text" placeholder="e.g., New York, Remote, San Francisco" className={`w-full px-4 py-2 border rounded-lg 'border-slate-300'`} disabled />
            <p className={`text-sm mt-2 'text-slate-600'`}>Unlock with premium subscription</p>
          </div>

          <div className={`p-4 rounded-lg border 'bg-slate-50 border-slate-200'`}>
            <label className="flex items-center justify-between mb-3">
              <span className="text-slate-900">Salary Range</span>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <input type="number" placeholder="Min" className={`px-4 py-2 border rounded-lg 'border-slate-300'`} disabled />
              <input type="number" placeholder="Max" className={`px-4 py-2 border rounded-lg 'border-slate-300'`} disabled />
            </div>
            <p className={`text-sm mt-2 'text-slate-600'`}>Unlock with premium subscription</p>
          </div>
        </div>
      </div>

      {/* General Settings */}
      <div className={`'bg-white border-slate-200' rounded-lg shadow-sm border p-6`}>
        <h3 className={`text-xl font-bold mb-4 'text-slate-900'`}>📋 General Settings</h3>
        <div className="space-y-4">
          <div>
            <h4 className={`font-semibold mb-3 'text-slate-900'`}>Availability & Status</h4>
            <label className="flex items-center gap-3">
              <input type="checkbox" className="w-4 h-4 text-cyan-600 rounded" />
              <span className="text-slate-700">I am an Immediate Joiner</span>
            </label>
          </div>

          <div>
            <h4 className={`font-semibold mb-3 'text-slate-900'`}>Expected Salary</h4>
            <div className="grid grid-cols-2 gap-4">
              <input type="number" placeholder="Min" className={`px-4 py-2 border rounded-lg 'border-slate-300'`} />
              <input type="number" placeholder="Max" className={`px-4 py-2 border rounded-lg 'border-slate-300'`} />
            </div>
          </div>

          <div>
            <h4 className={`font-semibold mb-3 'text-slate-900'`}>Profile Visibility</h4>
            <div className="space-y-3">
              <label className={`flex items-center justify-between p-3 rounded-lg border 'bg-slate-50 border-slate-200'`}>
                <span className="text-slate-900">Visible to Recruiters</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 text-cyan-600 rounded" />
              </label>
              <label className={`flex items-center justify-between p-3 rounded-lg border 'bg-slate-50 border-slate-200'`}>
                <span className="text-slate-900">Allow Recruiter Messages</span>
                <input type="checkbox" defaultChecked className="w-4 h-4 text-cyan-600 rounded" />
              </label>
            </div>
          </div>

          <button className="w-full px-6 py-3 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-semibold transition">
            Save Preferences
          </button>
        </div>
      </div>

      {/* Premium Features Highlight */}
      <div className={`'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200' rounded-lg shadow-sm border p-6`}>
        <h3 className={`text-lg font-bold mb-3 'text-yellow-900'`}>✨ Unlock Premium Features</h3>
        <div className={`grid grid-cols-1 md:grid-cols-2 gap-3 mb-4 'text-yellow-800'`}>
          <div>✓ Auto Apply to Jobs</div>
          <div>✓ Advanced Recommendations</div>
          <div>✓ Profile Boost & Visibility</div>
          <div>✓ Priority Support</div>
          <div>✓ Interview Tips & Prep</div>
          <div>✓ Resume Analytics</div>
        </div>
        <a href="/subscription" className={`inline-block px-6 py-2 rounded-lg font-semibold transition 'bg-yellow-500 hover:bg-yellow-600 text-white'`}>
          Subscribe Now & Get 7 Days Free
        </a>
      </div>
    </div>
  );

  const renderInterviewPractice = () => {
    const practiceFeatures = [
      {
        id: 'questions',
        title: 'Interview Questions',
        description: 'Practice with 500+ interview questions across all categories',
        icon: '❓',
        color: 'from-blue-500 to-cyan-500',
        path: '/interview-questions',
        stats: '500+ Questions'
      },
      {
        id: 'coding',
        title: 'Coding Practice',
        description: 'Solve coding challenges and improve your technical skills',
        icon: '💻',
        color: 'from-purple-500 to-pink-500',
        path: '/coding-practice',
        stats: '100+ Problems'
      },
      {
        id: 'mock',
        title: 'Mock Interviews',
        description: 'Simulate real interviews with AI-powered feedback',
        icon: '🎙️',
        color: 'from-orange-500 to-red-500',
        path: '/mock-interviews',
        stats: 'Unlimited Sessions'
      },
      {
        id: 'roadmaps',
        title: 'Job Roadmaps',
        description: '30-day learning paths for different roles',
        icon: '🗺️',
        color: 'from-green-500 to-emerald-500',
        path: '/job-roadmaps',
        stats: '5 Roles'
      },
      {
        id: 'skill-gap',
        title: 'Skill Gap Analyzer',
        description: 'Identify missing skills for your target role',
        icon: '📊',
        color: 'from-indigo-500 to-blue-500',
        path: '/skill-gap',
        stats: 'Personalized'
      },
      {
        id: 'performance',
        title: 'Performance Tracker',
        description: 'Track your progress and achievements',
        icon: '📈',
        color: 'from-yellow-500 to-orange-500',
        path: '/performance-tracker',
        stats: 'Analytics'
      }
    ];

    return (
      <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r bg-black text-white rounded-lg p-8">
          <h2 className="text-3xl font-bold">Interview Practice & Career Prep</h2>
          <p className="text-cyan-100 mt-2">Ace your interviews with comprehensive practice tools and personalized learning paths</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`'bg-white border-slate-200' rounded-lg p-4 border shadow-sm`}>
            <p className={`text-sm font-medium 'text-slate-600'`}>Total Practice Sessions</p>
            <p className={`text-2xl font-bold mt-2 'text-slate-900'`}>24</p>
          </div>
          <div className={`'bg-white border-slate-200' rounded-lg p-4 border shadow-sm`}>
            <p className={`text-sm font-medium 'text-slate-600'`}>Current Streak</p>
            <p className={`text-2xl font-bold mt-2 'text-slate-900'`}>7 days</p>
          </div>
          <div className={`'bg-white border-slate-200' rounded-lg p-4 border shadow-sm`}>
            <p className={`text-sm font-medium 'text-slate-600'`}>Interview Ready Score</p>
            <p className={`text-2xl font-bold mt-2 'text-slate-900'`}>78%</p>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {practiceFeatures.map(feature => (
            <div
              key={feature.id}
              className="bg-white border-slate-200 hover:border-slate-300 rounded-lg border shadow-sm hover:shadow-lg transition cursor-pointer p-6"
              onClick={() => navigate(feature.path)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`text-4xl ${feature.color} bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                  {feature.icon}
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                  {feature.stats}
                </span>
              </div>
              <h3 className={`text-lg font-bold mb-2 'text-slate-900'`}>
                {feature.title}
              </h3>
              <p className={`text-sm mb-4 'text-slate-600'`}>
                {feature.description}
              </p>
              <button className="w-full py-2 px-4 rounded-lg font-medium transition bg-cyan-600 hover:bg-cyan-700 text-white">
                Start Now →
              </button>
            </div>
          ))}
        </div>

        {/* Daily Challenge CTA */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200 rounded-lg border p-6">
          <h3 className={`text-lg font-bold mb-2 'text-green-900'`}>🎯 Today's Challenge</h3>
          <p className={`mb-4 'text-green-800'`}>
            Complete today's coding challenge and interview question to maintain your practice streak!
          </p>
          <button onClick={() => navigate('/daily-challenge')} className="px-6 py-2 rounded-lg font-semibold transition bg-green-600 hover:bg-green-700 text-white">
            View Challenge
          </button>
        </div>

        {/* Company Interview Prep CTA */}
        <div className={`'bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200' rounded-lg border p-6`}>
          <h3 className={`text-lg font-bold mb-2 'text-indigo-900'`}>🏢 Company-Specific Interview Prep</h3>
          <p className={`mb-4 'text-indigo-800'`}>
            Get specialized interview guides for top companies like Google, Amazon, Microsoft, and more.
          </p>
          <button onClick={() => navigate('/company-interview-prep')} className="px-6 py-2 rounded-lg font-semibold transition bg-indigo-600 hover:bg-indigo-700 text-white">
            Explore Companies →
          </button>
        </div>

        {/* Leaderboard CTA */}
        <div className={`'bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200' rounded-lg border p-6`}>
          <h3 className={`text-lg font-bold mb-2 'text-yellow-900'`}>🏆 Leaderboard & Competition</h3>
          <p className={`mb-4 'text-yellow-800'`}>
            Compete with other candidates and earn points on our global leaderboard.
          </p>
          <button onClick={() => navigate('/leaderboard')} className="px-6 py-2 rounded-lg font-semibold transition bg-yellow-600 hover:bg-yellow-700 text-white">
            View Leaderboard →
          </button>
        </div>
      </div>
    );
  };

  const navItems = [
    { id: 'home', label: 'Dashboard Home', icon: FiHome, section: 'home' },
    { id: 'profile', label: 'Profile Builder', icon: FiUser, section: 'profile' },
    { id: 'resume', label: 'Resume Manager', icon: FiFileText, section: 'resume' },
    { id: 'jobs', label: 'Job Search', icon: FiBriefcase, section: 'jobs' },
    { id: 'applications', label: 'Applications', icon: FiCheck, section: 'applications' },
    { id: 'saved', label: 'Saved Jobs', icon: FiBookmark, section: 'saved' },
    { id: 'invitations', label: 'Invitations', icon: FiInbox, section: 'invitations' },
    { id: 'recommendations', label: 'Recommendations', icon: FiAward, section: 'recommendations' },
    { id: 'recruiters', label: 'Recruiters', icon: FiUserCheck, section: 'recruiters' },
    { id: 'interview-practice', label: 'Interview Practice', icon: FiBriefcase, section: 'interview-practice' },
    { id: 'alerts', label: 'Job Alerts', icon: FiBell, section: 'alerts' },
    { id: 'notifications', label: 'Notifications', icon: FiBell, section: 'notifications', badge: unreadNotifications > 0 ? unreadNotifications : null },
    { id: 'activity', label: 'Activity', icon: FiActivity, section: 'activity' },
    { id: 'preferences', label: 'Settings', icon: FiSettings, section: 'preferences' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full min-h-screen bg-slate-50">
      {/* Sidebar */}
      <div
        className={`${
          sidebarOpen ? 'w-64' : 'w-20'
        } bg-slate-900 text-white transition-all duration-300 fixed h-full z-40 overflow-y-auto`}
      >
        <div className="p-6 border-b border-slate-700 flex items-center justify-between">
          {sidebarOpen && <h1 className="text-xl font-bold">Guider</h1>}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 hover:bg-slate-800 rounded-lg transition"
          >
            {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>

        {sidebarOpen && (
          <div className="p-4 m-3 bg-slate-800 rounded-lg mb-6 border border-cyan-500/20">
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
                <p className="text-xs text-slate-400 truncate">{userProfile?.title || 'Job Seeker'}</p>
              </div>
            </div>
            <button
              onClick={() => { setActiveSection('profile'); setEditingProfile(true); }}
              className="w-full px-3 py-2 bg-cyan-500 hover:bg-cyan-600 rounded text-sm font-medium text-white transition"
            >
              Edit Profile
            </button>
          </div>
        )}

        <nav className="space-y-1 p-4">
          {navItems.map(item => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveSection(item.section)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                  activeSection === item.section
                    ? 'bg-cyan-500 text-white'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
                title={!sidebarOpen ? item.label : ''}
              >
                <Icon size={20} className="flex-shrink-0" />
                {sidebarOpen && (
                  <>
                    <span className="flex-1 text-left text-sm font-medium">{item.label}</span>
                    {item.badge && (
                      <span className="inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-red-500 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </>
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex bottom-0 left-0 right-0 p-4 border-t border-slate-700">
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
        <div className="bg-white border-slate-200 shadow-sm border-b sticky top-0 z-30 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
              <h2 className="text-3xl font-bold text-slate-900">
                {navItems.find(item => item.section === activeSection)?.label}
              </h2>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveSection('notifications')}
                  className="relative p-2 rounded-lg transition text-slate-600 hover:bg-slate-200"
                >
                  <FiBell size={20} />
                  {unreadNotifications > 0 && (
                    <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></span>
                  )}
                </button>
              </div>
            </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="transition-colors duration-300">
            {activeSection === 'home' && renderDashboardHome()}
            {activeSection === 'profile' && renderProfileBuilder()}
            {activeSection === 'resume' && renderResumeManager()}
            {activeSection === 'jobs' && renderJobSearchCenter()}
            {activeSection === 'applications' && renderApplicationTracker()}
            {activeSection === 'saved' && renderSavedJobs()}
            {activeSection === 'invitations' && renderInvitations()}
            {activeSection === 'recommendations' && renderJobRecommendations()}
            {activeSection === 'recruiters' && renderRecruiterInteractions()}
            {activeSection === 'interview-practice' && renderInterviewPractice()}
            {activeSection === 'alerts' && renderJobAlerts()}
            {activeSection === 'notifications' && renderNotifications()}
            {activeSection === 'activity' && renderActivityTimeline()}
            {activeSection === 'preferences' && renderPreferences()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CandidateDashboard;
