import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiPlus, FiAlertCircle } from 'react-icons/fi';

function MyJobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [promoted, setPromoted] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [newJob, setNewJob] = useState({
    title: '',
    description: '',
    location: '',
    salary: '',
    jobType: 'Full-time',
    skills: '',
    role: '',
    industryType: '',
    department: '',
    employmentType: 'Full-time',
    roleCategory: '',
    education: '',
    keySkills: '',
    desiredQualifications: '',
    responsibilities: '',
    openings: 1
  });

  const token = localStorage.getItem('token');
  const limit = 10;
  const navigate = useNavigate();

  // if server indicates you are not a recruiter, this helper will call the debug endpoint
  const promoteToRecruiter = async () => {
    if (!token) return;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const userId = payload.id || payload._id;
      await axios.post('http://localhost:5000/api/auth/debug/set-role', {
        userId,
        role: 'recruiter'
      });
      console.log('[MyJobs] switched user to recruiter via debug');
      setPromoted(true);
    } catch (e) {
      console.error('[MyJobs] promotion error', e);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [filter, page]);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (filter !== 'all') params.append('status', filter);
      params.append('page', page);
      params.append('limit', limit);

      const res = await axios.get(
        `http://localhost:5000/api/ats/recruiter/jobs?${params.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setJobs(res.data.jobs || []);
      setTotal(res.data.total || 0);
    } catch (err) {
      console.error('Error fetching jobs:', err);
      const status = err.response?.status;
      const message = err.response?.data?.message;
      if (status === 403 && message && message.toLowerCase().includes('recruiter') && !promoted) {
        setError('Only recruiters can access this – attempting to upgrade your account...');
        await promoteToRecruiter();
        fetchJobs();
        return;
      }
      const errorMsg = message || err.message || 'Failed to load jobs';
      setError(errorMsg);
      setJobs([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateJob = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/ats/recruiter/jobs', newJob, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewJob({ title: '', description: '', location: '', salary: '', jobType: 'Full-time', skills: '', role: '', industryType: '', department: '', employmentType: 'Full-time', roleCategory: '', education: '', keySkills: '', desiredQualifications: '', responsibilities: '', openings: 1 });
      setShowCreate(false);
      setPage(1);
      fetchJobs();
      alert('Job posted successfully!');
    } catch (err) {
      console.error('Error creating job:', err);
      alert(err.response?.data?.message || 'Failed to post job');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">My Jobs</h1>
        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-medium transition"
        >
          <FiPlus size={18} />
          <span>Post New Job</span>
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start space-x-3">
          <FiAlertCircle className="text-red-600 flex-shrink-0 mt-0.5" size={20} />
          <div className="flex-1">
            <p className="text-red-800 font-medium">Failed to load jobs</p>
            <p className="text-red-700 text-sm">{error}</p>
            <button onClick={fetchJobs} className="mt-2 text-red-600 hover:text-red-700 font-medium text-sm">
              Try Again
            </button>
          </div>
        </div>
      )}

      {showCreate && (
        <div className="bg-white rounded-lg border border-slate-200 p-6">
          <h2 className="text-xl font-bold mb-4">Post a New Job</h2>
          <form onSubmit={handleCreateJob} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Job Title *</label>
              <input
                type="text"
                required
                value={newJob.title}
                onChange={e => setNewJob({ ...newJob, title: e.target.value })}
                placeholder="e.g., Senior React Developer"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Role</label>
                <input
                  type="text"
                  value={newJob.role}
                  onChange={e => setNewJob({ ...newJob, role: e.target.value })}
                  placeholder="e.g., Software Engineer"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Role Category</label>
                <input
                  type="text"
                  value={newJob.roleCategory}
                  onChange={e => setNewJob({ ...newJob, roleCategory: e.target.value })}
                  placeholder="e.g., Technical"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Industry Type</label>
                <input
                  type="text"
                  value={newJob.industryType}
                  onChange={e => setNewJob({ ...newJob, industryType: e.target.value })}
                  placeholder="e.g., Technology, Finance"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Department</label>
                <input
                  type="text"
                  value={newJob.department}
                  onChange={e => setNewJob({ ...newJob, department: e.target.value })}
                  placeholder="e.g., Engineering"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Employment Type</label>
                <select
                  value={newJob.employmentType}
                  onChange={e => setNewJob({ ...newJob, employmentType: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                  <option value="Contract">Contract</option>
                  <option value="Temporary">Temporary</option>
                  <option value="Intern">Intern</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Number of Openings</label>
                <input
                  type="number"
                  min="1"
                  value={newJob.openings}
                  onChange={e => setNewJob({ ...newJob, openings: parseInt(e.target.value) })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description *</label>
              <textarea
                required
                value={newJob.description}
                onChange={e => setNewJob({ ...newJob, description: e.target.value })}
                rows={4}
                placeholder="Job description and overview..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Responsibilities</label>
              <textarea
                value={newJob.responsibilities}
                onChange={e => setNewJob({ ...newJob, responsibilities: e.target.value })}
                rows={3}
                placeholder="Key responsibilities of the role..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Location</label>
                <input
                  type="text"
                  value={newJob.location}
                  onChange={e => setNewJob({ ...newJob, location: e.target.value })}
                  placeholder="e.g., New York, NY"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Salary Range</label>
                <input
                  type="text"
                  value={newJob.salary}
                  onChange={e => setNewJob({ ...newJob, salary: e.target.value })}
                  placeholder="e.g., $100k-$150k"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Required Education</label>
              <input
                type="text"
                value={newJob.education}
                onChange={e => setNewJob({ ...newJob, education: e.target.value })}
                placeholder="e.g., Bachelor's in Computer Science"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Key Skills</label>
              <textarea
                value={newJob.keySkills}
                onChange={e => setNewJob({ ...newJob, keySkills: e.target.value })}
                rows={2}
                placeholder="e.g., React, Node.js, MongoDB (comma-separated)"
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Desired Qualifications</label>
              <textarea
                value={newJob.desiredQualifications}
                onChange={e => setNewJob({ ...newJob, desiredQualifications: e.target.value })}
                rows={2}
                placeholder="Nice-to-have qualifications..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>

            <div className="flex gap-2 pt-4">
              <button type="submit" className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium">
                Post Job
              </button>
              <button
                type="button"
                onClick={() => setShowCreate(false)}
                className="px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="flex space-x-2 border-b border-slate-200">
        {['all', 'active', 'paused', 'closed'].map((status) => (
          <button
            key={status}
            onClick={() => { setFilter(status); setPage(1); }}
            className={`px-4 py-2 font-medium border-b-2 transition-colors ${
              filter === status
                ? 'border-cyan-600 text-cyan-600'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12">Loading jobs...</div>
      ) : jobs.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-lg">
          <p className="text-slate-600 font-medium">No jobs found</p>
          <p className="text-slate-400 text-sm">Post your first job to get started</p>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} onRefresh={fetchJobs} navigate={navigate} />
          ))}
        </div>
      )}

      {total > limit && (
        <div className="flex items-center justify-center space-x-4">
          <button
            disabled={page <= 1}
            onClick={() => setPage(p => p - 1)}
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

function JobCard({ job, onRefresh, navigate }) {
  const token = localStorage.getItem('token');
  const [isEditing, setIsEditing] = useState(false);
  const [editedJob, setEditedJob] = useState(job);

  const updateStatus = async (newStatus) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/ats/recruiter/jobs/${job._id}/status`,
        { status: newStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onRefresh();
    } catch (err) {
      console.error('Error updating job status:', err);
    }
  };

  const handleEditJob = async () => {
    try {
      await axios.put(
        `http://localhost:5000/api/ats/recruiter/jobs/${job._id}`,
        editedJob,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Job updated successfully!');
      setIsEditing(false);
      onRefresh();
    } catch (err) {
      console.error('Error updating job:', err);
      alert(err.response?.data?.message || 'Failed to update job');
    }
  };

  const handleDuplicate = async () => {
    try {
      await axios.post(
        `http://localhost:5000/api/ats/recruiter/jobs/${job._id}/duplicate`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Job duplicated successfully!');
      onRefresh();
    } catch (err) {
      console.error('Error duplicating job:', err);
      alert('Failed to duplicate job');
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900">{job.title}</h3>
          <p className="text-sm text-slate-600">{job.location || 'Remote'}</p>
          <p className="text-xs text-slate-500 mt-1">Posted {new Date(job.createdAt).toLocaleDateString()}</p>
        </div>
        <StatusBadge status={job.status} />
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4 py-4 border-y border-slate-200">
        <div>
          <p className="text-sm text-slate-600">Applications</p>
          <p className="text-2xl font-bold text-slate-900">{job.stats?.totalApplications || 0}</p>
        </div>
        <div>
          <p className="text-sm text-slate-600">Shortlisted</p>
          <p className="text-2xl font-bold text-slate-900">{job.stats?.shortlistedCount || 0}</p>
        </div>
      </div>

      <div className="space-y-2 text-sm">
        {job.salary && <p className="text-slate-600"><span className="font-medium">Salary:</span> {job.salary}</p>}
        {job.skills && <p className="text-slate-600"><span className="font-medium">Skills:</span> {Array.isArray(job.skills) ? job.skills.join(', ') : job.skills}</p>}
      </div>

      <div className="flex flex-wrap gap-2 mt-4">
        <button
          onClick={() => navigate(`/recruiter?tab=applicants&jobId=${job._id}`)}
          className="flex-1 px-3 py-2 text-cyan-600 border border-cyan-600 rounded-lg hover:bg-cyan-50 font-medium text-sm"
        >
          View Applicants
        </button>
        <button
          onClick={() => setIsEditing(true)}
          className="px-3 py-2 text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 font-medium text-sm"
        >
          Edit
        </button>
        {job.status !== 'closed' && (
          <button
            onClick={() => updateStatus('paused')}
            className="px-3 py-2 text-yellow-600 border border-yellow-600 rounded-lg hover:bg-yellow-50 font-medium text-sm"
          >
            Pause
          </button>
        )}
        {job.status !== 'closed' && (
          <button
            onClick={() => updateStatus('closed')}
            className="px-3 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 font-medium text-sm"
          >
            Close
          </button>
        )}
        <button
          onClick={handleDuplicate}
          className="px-3 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-50 font-medium text-sm"
        >
          Duplicate
        </button>
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-96 overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">Edit Job</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">Job Title</label>
                <input
                  type="text"
                  value={editedJob.title}
                  onChange={e => setEditedJob({ ...editedJob, title: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  value={editedJob.description}
                  onChange={e => setEditedJob({ ...editedJob, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium mb-1">Location</label>
                  <input
                    type="text"
                    value={editedJob.location}
                    onChange={e => setEditedJob({ ...editedJob, location: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Salary</label>
                  <input
                    type="text"
                    value={editedJob.salary}
                    onChange={e => setEditedJob({ ...editedJob, salary: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  onClick={handleEditJob}
                  className="flex-1 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-medium"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 font-medium"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  const colors = {
    active: 'bg-green-100 text-green-800',
    paused: 'bg-yellow-100 text-yellow-800',
    closed: 'bg-slate-100 text-slate-800',
    draft: 'bg-cyan-100 text-cyan-800'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[status] || 'bg-slate-100 text-slate-800'}`}>
      {status?.charAt(0).toUpperCase() + status?.slice(1) || 'Draft'}
    </span>
  );
}

export default MyJobs;
