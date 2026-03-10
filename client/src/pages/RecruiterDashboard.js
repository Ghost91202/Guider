// /* eslint-disable */
// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  CandidateMatching,
  InviteCandidates,
  FeaturedJob,
  JobAnalytics,
  CompanyAnalytics
} from '../components/PremiumFeatures/RecruiterPremiumFeatures';
import SubscriptionStatus, { FeatureLockedMessage, NotificationsCenter } from '../components/PremiumFeatures/SubscriptionStatus';

function RecruiterDashboard() {
  const navigate = useNavigate();
  const [user] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: '',
    description: '',
    companyName: user.companyName || '',
    companyWebsite: user.companyWebsite || '',
    location: '',
    salary: '',
    jobType: 'Full-time',
    skills: '' // comma-separated
  });
  const [search, setSearch] = useState({
    name: '',
    skills: '',
    location: '',
    title: '',
    minYears: ''
  });
  const [candidates, setCandidates] = useState([]);
  const token = localStorage.getItem('token');

  const fetchJobs = () => {
    if (!token) return;
    axios
      .get('http://localhost:5000/api/jobs/my', {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => {
        setJobs(res.data.jobs || []);
      })
      .catch((err) => {
        console.error('Error fetching recruiter jobs', err.response?.data || err.message);
        alert('Unable to load your jobs');
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    if (user.role !== 'recruiter') {
      setLoading(false);
      return;
    }

    // fetch jobs in parallel
    const fetchAll = async () => {
      try {
        const jobsRes = await axios.get('http://localhost:5000/api/jobs/my', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setJobs(jobsRes.data.jobs || []);
      } catch (err) {
        console.error('Error fetching initial recruiter data', err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /**
   * @param {React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>} e
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  /**
   * @param {React.ChangeEvent<HTMLInputElement>} e
   */
  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearch({ ...search, [name]: value });
  };

  const performSearch = () => {
    if (!token) return;
    axios
      .get('http://localhost:5000/api/users', {
        headers: { Authorization: `Bearer ${token}` },
        params: search
      })
      .then((res) => {
        setCandidates(res.data.users || []);
      })
      .catch((err) => {
        console.error('Candidate search error', err.response?.data || err.message);
        alert('Search failed');
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      skills: form.skills.split(',').map((s) => s.trim()).filter(Boolean)
    };
    axios
      .post('http://localhost:5000/api/jobs', payload, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then((res) => {
        alert('Job posted successfully');
        setForm({ title: '', description: '', location: '', salary: '', jobType: 'Full-time', skills: '' });
        fetchJobs();
      })
      .catch((err) => {
        console.error('Error posting job', err.response?.data || err.message);
        alert(err.response?.data?.message || 'Failed to post job');
      });
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (user.role !== 'recruiter') return <p className="p-6 text-red-600">Access denied. You are not a recruiter.</p>;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Recruiter Dashboard</h1>
        <NotificationsCenter />
      </div>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Post a New Job</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              required
              rows="4"
              className="w-full px-3 py-2 border rounded"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Company Name</label>
              <input
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Company Website</label>
              <input
                name="companyWebsite"
                value={form.companyWebsite}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Salary</label>
              <input
                name="salary"
                value={form.salary}
                onChange={handleChange}
                className="w-full px-3 py-2 border rounded"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Job Type</label>
            <select
              name="jobType"
              value={form.jobType}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
            >
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Skills (comma separated)</label>
            <input
              name="skills"
              value={form.skills}
              onChange={handleChange}
              className="w-full px-3 py-2 border rounded"
            />
          </div>
          <button
            type="submit"
            className="bg-cyan-500 text-white px-4 py-2 rounded hover:bg-cyan-600"
          >
            Post Job
          </button>
        </form>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Search Candidates</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              name="name"
              placeholder="Name"
              value={search.name}
              onChange={handleSearchChange}
              className="px-3 py-2 border rounded w-full"
					  />

            <input
              name="title"
              placeholder="Title or position"
              value={search.title}
              onChange={handleSearchChange}
              className="px-3 py-2 border rounded w-full"
            />
            <input
              name="location"
              placeholder="Location"
              value={search.location}
              onChange={handleSearchChange}
              className="px-3 py-2 border rounded w-full"
            />
            <input
              name="skills"
              placeholder="Skills (comma separated)"
              value={search.skills}
              onChange={handleSearchChange}
              className="px-3 py-2 border rounded w-full"
            />
            <input
              name="minYears"
              placeholder="Min experience (yrs)"
              value={search.minYears}
              onChange={handleSearchChange}
              className="px-3 py-2 border rounded w-full"
            />
          </div>
          <button
            onClick={performSearch}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
          >
            Search
          </button>
        </div>
        {candidates.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Results ({candidates.length})</h3>
            <ul className="space-y-4">
              {candidates.map((cand) => (
                <li key={cand._id} className="p-4 bg-white rounded shadow">
                  <p><strong>{cand.name}</strong> {cand.title && `- ${cand.title}`}</p>
                  {cand.location && <p className="text-slate-600">{cand.location}</p>}
                  {cand.skills && cand.skills.length > 0 && (
                    <p className="text-slate-600">Skills: {cand.skills.join(', ')}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-4">Your Posted Jobs</h2>
        {jobs.length === 0 ? (
          <p>No jobs posted yet.</p>
        ) : (
          <ul className="space-y-4">
            {jobs.map((job) => (
              <li key={job._id} className="p-4 bg-white rounded shadow">
                <h3 className="text-lg font-bold">{job.title}</h3>
                <p className="text-slate-600">{job.location || 'Location not specified'}</p>
                <p className="text-slate-600">{job.jobType} • {job.skills?.join(', ')}</p>
                <p className="text-slate-600">Posted on {new Date(job.createdAt).toLocaleDateString()}</p>
                {job.applicants && (
                  <p className="text-slate-600">Applicants: {job.applicants.length}</p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* premium features - all now free */}
      <section className="mt-8">
        <>
          <CandidateMatching />
          <InviteCandidates />
          <FeaturedJob />
          <JobAnalytics />
          <CompanyAnalytics />
        </>
      </section>
    </div>
  );
}

export default RecruiterDashboard;
