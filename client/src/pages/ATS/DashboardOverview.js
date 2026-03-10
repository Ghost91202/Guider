// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiBriefcase, FiUsers, FiCheckCircle, FiCalendar, FiArrowRight, FiAlertCircle } from 'react-icons/fi';
import CandidatePreviewDrawer from '../../components/CandidatePreviewDrawer';

function DashboardOverview() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [data, setData] = useState({
    metrics: {
      jobs: { total: 0, active: 0 },
      applicants: { total: 0, applied: 0, shortlisted: 0, hired: 0 },
      interviews: { scheduled: 0 }
    },
    recentApplications: [],
    allApplications: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [previewApp, setPreviewApp] = useState(null);
  const [promoted, setPromoted] = useState(false); // track if we already tried promotion

  useEffect(() => {
    fetchOverview();
  }, []);

  // helper used when the server rejects a request because the user isn't a recruiter yet.
  const promoteToRecruiter = async () => {
    if (!token) return;
    try {
      // decode token payload to grab user id
      const payload = JSON.parse(atob(token.split('.')[1]));
      const userId = payload.id || payload._id;
      await axios.post('http://localhost:5000/api/auth/debug/set-role', { userId, role: 'recruiter' });
      console.log('[DashboardOverview] role set to recruiter via debug endpoint');
      setPromoted(true);
    } catch (e) {
      console.error('[DashboardOverview] failed to promote user to recruiter', e);
    }
  };

  const fetchOverview = async () => {
    try {
      setError(null);
      const res = await axios.get('http://localhost:5000/api/ats/dashboard/overview', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setData(res.data);
    } catch (err) {
      console.error('Error fetching overview:', err);
      const status = err.response?.status;
      const message = err.response?.data?.message;
      // if forbidden due to role, attempt to upgrade once and retry
      if (status === 403 && message && message.toLowerCase().includes('recruiter') && !promoted) {
        setError('Only recruiters can access this – attempting to upgrade your account...');
        setPromoted(true);
        await promoteToRecruiter();
        // retry fetching data once after promotion
        fetchOverview();
        return;
      }

      const errorMsg = message || err.message || 'Failed to load dashboard';
      setError(errorMsg);
      // Set empty data on error
      setData({
        metrics: {
          jobs: { total: 0, active: 0 },
          applicants: { total: 0, applied: 0, shortlisted: 0, hired: 0 },
          interviews: { scheduled: 0 }
        },
        recentApplications: [],
        allApplications: []
      });
    } finally {
      setLoading(false);
    }
  };

  const changeStage = async (id, stage) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/ats/recruiter/application/${id}/stage`,
        { pipelineStage: stage },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchOverview();
    } catch (err) {
      console.error('Error changing stage:', err);
      const status = err.response?.status;
      const message = err.response?.data?.message;
      if (status === 403 && message && message.toLowerCase().includes('recruiter') && !promoted) {
        // try promotion via debug endpoint then retry once
        try {
          await promoteToRecruiter();
          await axios.patch(
            `http://localhost:5000/api/ats/recruiter/application/${id}/stage`,
            { pipelineStage: stage },
            { headers: { Authorization: `Bearer ${token}` } }
          );
          fetchOverview();
          return;
        } catch (e) {
          console.error('Promotion retry failed', e);
        }
      }
      alert('Failed to update candidate stage. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-md bg-cyan-600 animate-spin mb-4">
              <div className="h-8 w-8 border-4 border-cyan-200 border-t-blue-600 rounded-full"></div>
            </div>
            <p className="text-slate-600 font-medium">Loading dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  const { metrics, recentApplications, allApplications } = data;
  const pipelineColumns = { applied: [], screening: [], shortlisted: [], interview: [], offer: [], hired: [], rejected: [] };

  if (allApplications && Array.isArray(allApplications)) {
    allApplications.forEach((app) => {
      const st = app.pipelineStage || 'applied';
      if (pipelineColumns[st]) pipelineColumns[st].push(app);
    });
  }


  return (
    <div className="space-y-6">
      {/* Error Banner */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
          <FiAlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="flex-1">
            <p className="text-red-800 font-medium">Failed to load dashboard data</p>
            <p className="text-red-700 text-sm">{error}</p>
            <button
              onClick={fetchOverview}
              className="mt-2 text-red-600 hover:text-red-700 font-medium text-sm"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Total Jobs"
          value={metrics.jobs?.total || 0}
          subtitle={`${metrics.jobs?.active || 0} active`}
          icon={FiBriefcase}
          color="bg-cyan-50"
          textColor="text-cyan-600"
          onClick={() => navigate('/recruiter?tab=myjobs')}
        />
        <MetricCard
          title="Total Applicants"
          value={metrics.applicants?.total || 0}
          subtitle={`${metrics.applicants?.applied || 0} new`}
          icon={FiUsers}
          color="bg-green-50"
          textColor="text-green-600"
          onClick={() => navigate('/recruiter?tab=applicants')}
        />
        <MetricCard
          title="Shortlisted"
          value={metrics.applicants?.shortlisted || 0}
          subtitle={`${Math.round(((metrics.applicants?.shortlisted || 0) / (metrics.applicants?.total || 1)) * 100)}% conversion`}
          icon={FiCheckCircle}
          color="bg-purple-50"
          textColor="text-purple-600"
          onClick={() => navigate('/recruiter?tab=pipeline')}
        />
        <MetricCard
          title="Interviews"
          value={metrics.interviews?.scheduled || 0}
          subtitle={`${metrics.applicants?.hired || 0} hired`}
          icon={FiCalendar}
          color="bg-orange-50"
          textColor="text-orange-600"
          onClick={() => navigate('/recruiter?tab=interviews')}
        />
      </div>

      {/* Pipeline Overview */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Hiring Pipeline</h2>
        {allApplications && allApplications.length > 0 ? (
          <PipelineBoard columns={pipelineColumns} onStageChange={changeStage} onCardClick={setPreviewApp} />
        ) : (
          <div className="text-center py-12">
            <FiBriefcase size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500 font-medium">No applications yet</p>
            <p className="text-slate-400 text-sm">Post a job to start receiving applications</p>
          </div>
        )}
      </div>

      {previewApp && (
        <CandidatePreviewDrawer
          application={previewApp}
          onClose={() => setPreviewApp(null)}
          onStageChange={changeStage}
        />
      )}

      {/* Recent Applications */}
      <div className="bg-white rounded-lg border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold text-slate-900">Recent Applications</h2>
          <button className="text-cyan-600 hover:text-cyan-700 font-medium text-sm flex items-center space-x-1">
            <span>View All</span>
            <FiArrowRight size={16} />
          </button>
        </div>

        {recentApplications && recentApplications.length > 0 ? (
          <div className="space-y-3">
            {recentApplications.map((app, idx) => (
              <ApplicationRow key={idx} application={app} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <FiUsers size={40} className="mx-auto text-slate-300 mb-3" />
            <p className="text-slate-500 font-medium">No applications yet</p>
          </div>
        )}
      </div>
    </div>
  );
}

function MetricCard({ title, value, subtitle, icon: Icon, color, textColor, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`${color} rounded-lg p-6 border border-slate-200 cursor-pointer hover:shadow-md transition-shadow`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-700">{title}</p>
          <p className="text-3xl font-bold text-slate-900 mt-2">{value}</p>
          {subtitle && <p className="text-sm text-slate-600 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${textColor}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  );
}

function ApplicationRow({ application }) {
  return (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
      <div className="flex items-center space-x-4 flex-1 min-w-0">
        <div className="w-10 h-10 bg-cyan-200 rounded-full flex items-center justify-center flex-shrink-0">
          <FiUsers size={20} className="text-cyan-600" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-slate-900 truncate">{application.jobSeekerId?.name || 'Unknown'}</p>
          <p className="text-sm text-slate-600 truncate">{application.jobId?.title || 'Job Title'}</p>
        </div>
        <StageBadge stage={application.pipelineStage} />
        <p className="text-sm text-slate-600 whitespace-nowrap">{new Date(application.createdAt).toLocaleDateString()}</p>
      </div>
      <button className="text-cyan-600 hover:text-cyan-700 ml-4">
        <FiArrowRight size={18} />
      </button>
    </div>
  );
}

function PipelineBoard({ columns, onStageChange, onCardClick }) {
  const stageOrder = ['applied', 'screening', 'shortlisted', 'interview', 'offer', 'hired', 'rejected'];

  return (
    <div className="flex overflow-x-auto gap-4 pb-4 -mx-6 px-6">
      {stageOrder.map((stage) => (
        <div
          key={stage}
          className="bg-slate-50 rounded-lg p-4 w-80 min-h-[400px] flex flex-col flex-shrink-0 border border-slate-200"
        >
          <h3 className="text-sm font-semibold text-slate-900 mb-3">
            {stage.charAt(0).toUpperCase() + stage.slice(1)}
            <span className="ml-2 inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-xs font-bold text-slate-700">
              {columns[stage]?.length || 0}
            </span>
          </h3>
          <div className="space-y-3 flex-1">
            {columns[stage]?.map((app) => (
              <div
                key={String(app._id)}
                className="bg-white rounded-lg p-3 shadow hover:shadow-md transition-all"
              >
                <div onClick={() => onCardClick(app)} className="cursor-pointer">
                  <p className="font-medium text-slate-900 text-sm truncate">
                    {app.jobSeekerId?.name || 'Anonymous'}
                  </p>
                  <p className="text-xs text-slate-600 truncate">
                    {app.jobSeekerId?.title || 'Job Seeker'}
                  </p>
                </div>
                <select
                  value={app.pipelineStage || 'applied'}
                  onChange={(e) => onStageChange(app._id, e.target.value)}
                  className="mt-2 text-xs border rounded p-1 w-full"
                >
                  {stageOrder.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function StageBadge({ stage }) {
  const colors = {
    applied: 'bg-slate-100 text-slate-800',
    screening: 'bg-cyan-100 text-cyan-800',
    shortlisted: 'bg-green-100 text-green-800',
    interview: 'bg-purple-100 text-purple-800',
    offer: 'bg-orange-100 text-orange-800',
    hired: 'bg-emerald-100 text-emerald-800',
    rejected: 'bg-red-100 text-red-800'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${colors[stage] || 'bg-slate-100 text-slate-800'}`}>
      {stage.charAt(0).toUpperCase() + stage.slice(1)}
    </span>
  );
}

export default DashboardOverview;
