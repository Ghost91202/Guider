import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * AI Candidate Matching Component
 */
export const CandidateMatching = ({ jobId, userToken }) => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchMatches();
  }, [page]);

  const fetchMatches = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/recruiter-premium/candidate-matches/${jobId}?page=${page}`,
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      setMatches(response.data.matches);
    } catch (error) {
      console.error('Error fetching matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateMatches = async () => {
    setGenerating(true);
    try {
      await axios.post(
        `${API_URL}/recruiter-premium/generate-matches/${jobId}`,
        {},
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      fetchMatches();
      alert('Candidate matches generated!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error generating matches');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800">🤖 Top Matching Candidates</h3>
        <button
          onClick={handleGenerateMatches}
          disabled={generating}
          className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded transition disabled:opacity-50"
        >
          {generating ? 'Generating...' : 'Generate Matches'}
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading matches...</p>
      ) : matches.length === 0 ? (
        <p className="text-gray-500">No matches yet. Click "Generate Matches" to find candidates.</p>
      ) : (
        <div className="space-y-3">
          {matches.map((match) => (
            <div key={match._id} className="p-4 border border-gray-200 rounded hover:shadow-md transition">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-semibold text-gray-800">{match.candidateName}</h4>
                  <p className="text-sm text-gray-600">{match.candidateTitle} • {match.candidateExperience} yrs</p>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full font-semibold">
                  {match.matchScore}%
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-sm mb-2">
                <div className="bg-blue-50 p-2 rounded">
                  <p className="text-gray-600">Skills</p>
                  <p className="font-semibold">{match.skillMatch}%</p>
                </div>
                <div className="bg-green-50 p-2 rounded">
                  <p className="text-gray-600">Experience</p>
                  <p className="font-semibold">{match.experienceMatch}%</p>
                </div>
                <div className="bg-yellow-50 p-2 rounded">
                  <p className="text-gray-600">Location</p>
                  <p className="font-semibold">{match.locationMatch}%</p>
                </div>
              </div>
              {match.matchingSkills?.length > 0 && (
                <p className="text-xs text-gray-600">
                  Matching: {match.matchingSkills.join(', ')}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Invite Candidates Component
 */
export const InviteCandidates = ({ jobId, jobTitle, userToken, onInviteSent }) => {
  const [candidateId, setCandidateId] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [bulkInvite, setBulkInvite] = useState(false);
  const [selectedCandidates, setSelectedCandidates] = useState([]);

  const handleInvite = async () => {
    if (!candidateId) {
      alert('Please select a candidate');
      return;
    }

    setSending(true);
    try {
      await axios.post(
        `${API_URL}/recruiter-premium/invite-candidate`,
        { candidateId, jobId, message },
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      alert('Invitation sent successfully!');
      setCandidateId('');
      setMessage('');
      onInviteSent?.();
    } catch (error) {
      alert(error.response?.data?.message || 'Error sending invitation');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4">📧 Invite Candidates</h3>

      {!bulkInvite ? (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Candidate ID</label>
            <input
              type="text"
              value={candidateId}
              onChange={(e) => setCandidateId(e.target.value)}
              placeholder="Enter candidate ID"
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Message (optional)</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Add a personalized message"
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded"
            />
          </div>
          <button
            onClick={handleInvite}
            disabled={sending}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded font-semibold transition disabled:opacity-50"
          >
            {sending ? 'Sending...' : 'Send Invitation'}
          </button>
          <button
            onClick={() => setBulkInvite(true)}
            className="w-full px-4 py-2 border border-blue-500 text-blue-500 hover:bg-blue-50 rounded font-semibold transition"
          >
            Bulk Invite (Enterprise)
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-gray-600">Select multiple candidates to invite</p>
          <button
            onClick={() => setBulkInvite(false)}
            className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded hover:bg-gray-50"
          >
            Back
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * Featured Job Component
 */
export const FeaturedJob = ({ jobId, jobTitle, userToken, isFeatured, onFeatureToggle }) => {
  const [featuring, setFeaturing] = useState(false);
  const [duration, setDuration] = useState(7);

  const handleFeatureJob = async () => {
    setFeaturing(true);
    try {
      await axios.post(
        `${API_URL}/recruiter-premium/featured-job/${jobId}`,
        { duration },
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      alert('Job featured successfully!');
      onFeatureToggle?.();
    } catch (error) {
      alert(error.response?.data?.message || 'Error featuring job');
    } finally {
      setFeaturing(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg shadow-md border border-yellow-200">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            ⭐ Featured Job Listing
          </h3>
          <p className="text-gray-600 mt-2">
            Make your job appear at the top of search results
          </p>
          {isFeatured && (
            <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded text-green-800 text-sm">
              ✓ This job is currently featured
            </div>
          )}
        </div>
        {!isFeatured && (
          <div className="ml-4 flex flex-col gap-2">
            <select
              value={duration}
              onChange={(e) => setDuration(parseInt(e.target.value))}
              className="px-3 py-2 border border-gray-300 rounded"
              disabled={featuring}
            >
              <option value={7}>7 Days</option>
              <option value={14}>14 Days</option>
              <option value={30}>30 Days</option>
            </select>
            <button
              onClick={handleFeatureJob}
              disabled={featuring}
              className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded transition disabled:opacity-50"
            >
              {featuring ? 'Processing...' : 'Feature Job'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Job Analytics Component
 */
export const JobAnalytics = ({ jobId, userToken }) => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [jobId]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/recruiter-premium/job-analytics/${jobId}`,
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-gray-500">Loading analytics...</p>;
  if (!analytics) return <p className="text-gray-500">No analytics data available</p>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Job Analytics</h3>
      <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
        <div className="p-4 bg-blue-50 rounded text-center">
          <p className="text-gray-600 text-sm">Views</p>
          <p className="text-2xl font-bold text-blue-600">{analytics.metrics.totalViews}</p>
        </div>
        <div className="p-4 bg-green-50 rounded text-center">
          <p className="text-gray-600 text-sm">Applications</p>
          <p className="text-2xl font-bold text-green-600">{analytics.metrics.totalApplications}</p>
        </div>
        <div className="p-4 bg-purple-50 rounded text-center">
          <p className="text-gray-600 text-sm">Shortlisted</p>
          <p className="text-2xl font-bold text-purple-600">{analytics.metrics.shortlistedCandidates}</p>
        </div>
        <div className="p-4 bg-yellow-50 rounded text-center">
          <p className="text-gray-600 text-sm">Conversion</p>
          <p className="text-2xl font-bold text-yellow-600">{analytics.metrics.conversionRate}</p>
        </div>
        <div className="p-4 bg-red-50 rounded text-center">
          <p className="text-gray-600 text-sm">Close Rate</p>
          <p className="text-2xl font-bold text-red-600">{analytics.metrics.closeRate}</p>
        </div>
      </div>
    </div>
  );
};

/**
 * Company Analytics Component
 */
export const CompanyAnalytics = ({ userToken }) => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCompanyAnalytics();
  }, []);

  const fetchCompanyAnalytics = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/recruiter-premium/company-analytics`,
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      setAnalytics(response.data);
    } catch (error) {
      console.error('Error fetching company analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-gray-500">Loading company analytics...</p>;
  if (!analytics) return <p className="text-gray-500">No analytics data available</p>;

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4">📈 Company Analytics - {analytics.companyName}</h3>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-blue-50 rounded">
          <p className="text-gray-600 text-sm">Total Jobs</p>
          <p className="text-2xl font-bold text-blue-600">{analytics.metrics.totalJobs}</p>
        </div>
        <div className="p-4 bg-green-50 rounded">
          <p className="text-gray-600 text-sm">Active Jobs</p>
          <p className="text-2xl font-bold text-green-600">{analytics.metrics.activeJobs}</p>
        </div>
        <div className="p-4 bg-purple-50 rounded">
          <p className="text-gray-600 text-sm">Total Views</p>
          <p className="text-2xl font-bold text-purple-600">{analytics.metrics.totalViews}</p>
        </div>
        <div className="p-4 bg-yellow-50 rounded">
          <p className="text-gray-600 text-sm">Conversion Rate</p>
          <p className="text-2xl font-bold text-yellow-600">{analytics.metrics.conversionRate}</p>
        </div>
      </div>

      {analytics.topJobs?.length > 0 && (
        <div>
          <h4 className="font-semibold text-gray-800 mb-3">Top Performing Jobs</h4>
          <div className="space-y-2">
            {analytics.topJobs.map((job, idx) => (
              <div key={idx} className="flex justify-between p-3 border border-gray-200 rounded">
                <span className="text-gray-800">{job.title}</span>
                <span className="text-gray-600">{job.applications} applications</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default { CandidateMatching, InviteCandidates, FeaturedJob, JobAnalytics, CompanyAnalytics };
