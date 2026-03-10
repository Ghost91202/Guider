import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiFilter } from 'react-icons/fi';
import CandidatePreviewDrawer from '../../components/CandidatePreviewDrawer';

function Applicants() {
  const token = localStorage.getItem('token');
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(false);
  const [jobFilter, setJobFilter] = useState('all');
  const [previewApp, setPreviewApp] = useState(null);
  const [stageFilter, setStageFilter] = useState('all');
  const [experienceFilter, setExperienceFilter] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);

  const limit = 20;
  const stages = ['applied', 'screening', 'shortlisted', 'interview', 'offer', 'hired', 'rejected'];

  useEffect(() => {
    // Load available jobs
    axios.get('http://localhost:5000/api/ats/recruiter/jobs?status=all&limit=100', {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setJobs(res.data.jobs || []))
      .catch(err => console.error('Error loading jobs:', err));

    // parse query param for jobId
    const params = new URLSearchParams(window.location.search);
    const jobId = params.get('jobId');
    if (jobId) setJobFilter(jobId);
  }, [token]);

  useEffect(() => {
    fetchApplicants();
  }, [jobFilter, stageFilter, experienceFilter, locationFilter, page]);

  useEffect(() => {
    setPage(1);
  }, [jobFilter, stageFilter, experienceFilter, locationFilter]);

  const fetchApplicants = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (jobFilter && jobFilter !== 'all') params.append('jobId', jobFilter);
      if (stageFilter && stageFilter !== 'all') params.append('stage', stageFilter);
      if (experienceFilter) params.append('experience', experienceFilter);
      if (locationFilter) params.append('location', locationFilter);
      params.append('page', page);
      params.append('limit', limit);

      const res = await axios.get(
        `http://localhost:5000/api/ats/recruiter/applicants?${params.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setApplicants(res.data.applicants || []);
      setTotal(res.data.total || 0);
    } catch (err) {
      console.error('Error fetching applicants:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Applicants</h1>

      {/* Filters */}
      <div className="bg-white rounded-lg border border-slate-200 p-4 grid grid-cols-1 md:grid-cols-5 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Job</label>
          <select
            value={jobFilter}
            onChange={(e) => setJobFilter(e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="all">All Jobs</option>
            {jobs.map(j => (
              <option key={j._id} value={j._id}>{j.title}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Stage</label>
          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
          >
            <option value="all">All Stages</option>
            {stages.map((stage) => (
              <option key={stage} value={stage}>
                {stage.charAt(0).toUpperCase() + stage.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Experience (yrs)</label>
          <input
            type="number"
            value={experienceFilter}
            onChange={(e) => setExperienceFilter(e.target.value)}
            placeholder="0"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
          <input
            type="text"
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            placeholder="City or region"
            className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        <div className="flex items-end">
          <button className="w-full px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-medium flex items-center justify-center space-x-2">
            <FiFilter size={18} />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Applicants Table */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Candidate</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Job</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Stage</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Applied</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                    Loading applicants...
                  </td>
                </tr>
              ) : applicants.length === 0 ? (
                <tr>
                  <td colSpan="5" className="px-6 py-8 text-center text-slate-500">
                    No applicants found
                  </td>
                </tr>
              ) : (
                applicants.map((app) => (
                  <tr key={app._id} className="border-b border-slate-200 hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-slate-900">{app.jobSeekerId?.name || 'Unknown'}</p>
                        <p className="text-sm text-slate-600">{app.jobSeekerId?.email || 'No email'}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-700">{app.jobId?.title || 'Job Deleted'}</td>
                    <td className="px-6 py-4">
                      <StageBadge stage={app.pipelineStage} />
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(app.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        className="text-cyan-600 hover:text-cyan-700 font-medium text-sm"
                        onClick={() => setPreviewApp(app)}
                      >
                        View Profile
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {previewApp && (
        <CandidatePreviewDrawer
          application={previewApp}
          onClose={() => setPreviewApp(null)}
          onStageChange={(id, stage) => {
            // refresh list after stage change
            fetchApplicants();
          }}
        />
      )}

      {total > limit && (
        <div className="flex justify-center items-center space-x-4">
          <button
            disabled={page <= 1}
            onClick={() => setPage(p => Math.max(p - 1, 1))}
            className="px-3 py-1 bg-slate-200 rounded disabled:opacity-50 hover:bg-slate-300"
          >
            Previous
          </button>
          <span className="text-sm">Page {page} of {Math.ceil(total / limit)}</span>
          <button
            disabled={page >= Math.ceil(total / limit)}
            onClick={() => setPage(p => p + 1)}
            className="px-3 py-1 bg-slate-200 rounded disabled:opacity-50 hover:bg-slate-300"
          >
            Next
          </button>
        </div>
      )}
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
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[stage] || 'bg-slate-100 text-slate-800'}`}>
      {stage?.charAt(0).toUpperCase() + stage?.slice(1)}
    </span>
  );
}

export default Applicants;
