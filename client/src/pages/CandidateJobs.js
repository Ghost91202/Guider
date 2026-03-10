import React, { useState, useEffect } from 'react';
import { FiSearch, FiMapPin, FiDollarSign, FiClock, FiBookmark } from 'react-icons/fi';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function CandidateJobs() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ location: '', experience: '', salary: '', jobType: '', workMode: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    fetchJobs();
  }, [token]);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ ...filters, keyword: search });
      const res = await axios.get(`/api/candidate-dashboard/jobs/search?${params}`, { headers: { Authorization: `Bearer ${token}` } });
      setJobs(res.data.jobs || []);
    } catch (err) {
      setError('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveJob = async (jobId) => {
    try {
      await axios.post(`/api/candidate-dashboard/saved-jobs/${jobId}`, {}, { headers: { Authorization: `Bearer ${token}` } });
      setSavedJobs([...savedJobs, jobId]);
    } catch (err) {
      alert('Unable to save job');
    }
  };

  const handleApplyJob = async (jobId) => {
    try {
      await axios.post(`/api/applications/${jobId}/apply`, {}, { headers: { Authorization: `Bearer ${token}` } });
      alert('Applied successfully');
    } catch (err) {
      alert('Unable to apply');
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Browse Jobs</h2>
      <div className="flex gap-2 mb-6">
        <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search jobs..." className="border px-3 py-2 rounded w-full" />
        <button onClick={fetchJobs} className="bg-cyan-600 text-white px-4 py-2 rounded"> <FiSearch /> Search </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {jobs.map(job => (
          <div key={job._id} className="bg-white rounded-lg shadow p-4 border border-slate-200">
            <h3 className="font-bold text-lg">{job.title}</h3>
            <p className="text-slate-600">{job.company?.name || job.company}</p>
            <div className="flex gap-4 text-sm text-slate-500 mt-2">
              <span><FiMapPin /> {job.location}</span>
              <span><FiDollarSign /> {job.salary || '—'}</span>
              <span><FiClock /> {job.jobType}</span>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => handleSaveJob(job._id)} className="p-2 text-yellow-600 hover:bg-yellow-100 rounded-lg transition"><FiBookmark /></button>
              <button onClick={() => handleApplyJob(job._id)} className="px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 text-sm font-medium transition">Apply</button>
            </div>
          </div>
        ))}
      </div>
      {loading && <div className="mt-6 text-center">Loading jobs...</div>}
      {error && <div className="mt-6 text-center text-red-600">{error}</div>}
    </div>
  );
}

export default CandidateJobs;
