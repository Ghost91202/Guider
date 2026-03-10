import React, { useState, useEffect } from 'react';
import axios from 'axios';

function Analytics() {
  const token = localStorage.getItem('token');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/ats/dashboard/overview', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setData(res.data);
    } catch (err) {
      console.error('Error fetching analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading analytics...</div>;
  }

  const metrics = data?.metrics || {};
  const applicants = metrics.applicants || {};

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Analytics & Reports</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Hiring Funnel */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Hiring Funnel</h2>
          <div className="space-y-4">
            {Object.entries(applicants).map(([stage, count]) => {
              if (stage === 'total') return null;
              const percentage = applicants.total ? Math.round((count / applicants.total) * 100) : 0;
              return (
                <div key={stage}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-slate-700 capitalize">{stage}</span>
                    <span className="text-xs font-semibold text-slate-600">{count} ({percentage}%)</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div
                      className="bg-cyan-600 h-2 rounded-full transition-all"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Key Metrics */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Key Metrics</h2>
          <div className="space-y-4">
            <MetricRow
              label="Total Applicants"
              value={applicants.total || 0}
              color="text-cyan-600"
            />
            <MetricRow
              label="Conversion Rate (Applied to Hired)"
              value={`${applicants.total > 0 ? Math.round((applicants.hired / applicants.total) * 100) : 0}%`}
              color="text-green-600"
            />
            <MetricRow
              label="Shortlist Rate"
              value={`${applicants.total > 0 ? Math.round((applicants.shortlisted / applicants.total) * 100) : 0}%`}
              color="text-purple-600"
            />
            <MetricRow
              label="Interview Rate"
              value={`${applicants.total > 0 ? Math.round((applicants.interview / applicants.total) * 100) : 0}%`}
              color="text-orange-600"
            />
          </div>
        </div>

        {/* Jobs Overview */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Jobs Overview</h2>
          <div className="space-y-3">
            {Object.entries(metrics.jobs || {}).map(([status, count]) => (
              <div key={status} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                <span className="text-sm text-slate-700 capitalize">{status}</span>
                <span className="font-semibold text-slate-900">{count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Interviews Overview */}
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Interviews</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-cyan-50 rounded-lg">
              <span className="text-sm text-slate-700">Scheduled</span>
              <span className="font-semibold text-cyan-900">{metrics.interviews?.scheduled || 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm text-slate-700">Completed</span>
              <span className="font-semibold text-green-900">{metrics.interviews?.completed || 0}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
              <span className="text-sm text-slate-700">Pending</span>
              <span className="font-semibold text-slate-900">
                {(metrics.interviews?.scheduled || 0) - (metrics.interviews?.completed || 0)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricRow({ label, value, color }) {
  return (
    <div className="flex items-center justify-between py-2 borderb border-slate-100">
      <span className="text-sm text-slate-600">{label}</span>
      <span className={`text-2xl font-bold ${color}`}>{value}</span>
    </div>
  );
}

export default Analytics;
