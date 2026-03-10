import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * Profile Boost Component - allows candidates to boost their profiles
 */
export const ProfileBoost = ({ userToken, onBoostActivated }) => {
  const [boosting, setBoosting] = useState(false);
  const [boostStatus, setBoostStatus] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(7);

  useEffect(() => {
    fetchBoostStatus();
  }, []);

  const fetchBoostStatus = async () => {
    try {
      const response = await axios.get(`${API_URL}/candidate/boost-status`, {
        headers: { Authorization: `Bearer ${userToken}` }
      });
      setBoostStatus(response.data);
    } catch (error) {
      console.error('Error fetching boost status:', error);
    }
  };

  const handleBoost = async () => {
    setBoosting(true);
    try {
      const response = await axios.post(
        `${API_URL}/candidate/boost-profile`,
        { duration: selectedDuration },
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      setBoostStatus({ boosted: true, boost: response.data.boost });
      onBoostActivated?.();
      alert('Your profile has been boosted!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error activating boost');
    } finally {
      setBoosting(false);
    }
  };

  return (
    <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-lg shadow-md border border-yellow-200">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            ⭐ Profile Boost
          </h3>
          <p className="text-gray-600 mt-2">
            Make your profile stand out and appear higher in recruiter searches
          </p>
          {boostStatus?.boosted && (
            <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded text-green-800">
              ✓ Your profile is currently boosted until {new Date(boostStatus.boost.endDate).toLocaleDateString()}
            </div>
          )}
        </div>
        {!boostStatus?.boosted && (
          <div className="ml-4 flex flex-col gap-2">
            <select
              value={selectedDuration}
              onChange={(e) => setSelectedDuration(parseInt(e.target.value))}
              className="px-3 py-2 border border-gray-300 rounded"
              disabled={boosting}
            >
              <option value={7}>7 Days</option>
              <option value={14}>14 Days</option>
              <option value={30}>30 Days</option>
            </select>
            <button
              onClick={handleBoost}
              disabled={boosting}
              className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded transition disabled:opacity-50"
            >
              {boosting ? 'Activating...' : 'Activate Boost'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Profile Views Component - see who viewed your profile
 */
export const ProfileViews = ({ userToken }) => {
  const [views, setViews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchProfileViews();
  }, [page]);

  const fetchProfileViews = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/candidate/profile-views?page=${page}&limit=10`,
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      setViews(response.data.views);
      setTotalPages(response.data.pagination.pages);
    } catch (error) {
      console.error('Error fetching profile views:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        👁️ Who Viewed Your Profile
      </h3>
      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : views.length === 0 ? (
        <p className="text-gray-500">No profile views yet. Keep your profile updated!</p>
      ) : (
        <>
          <div className="space-y-3">
            {views.map((view) => (
              <div key={view._id} className="flex items-center justify-between p-3 border border-gray-200 rounded hover:bg-gray-50">
                <div>
                  <p className="font-semibold text-gray-800">{view.recruiterName}</p>
                  <p className="text-sm text-gray-600">{view.recruiterCompany}</p>
                  <p className="text-xs text-gray-500">{new Date(view.viewedAt).toLocaleString()}</p>
                </div>
                <span className="text-blue-500 font-medium">Viewed</span>
              </div>
            ))}
          </div>
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-4">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50"
              >
                Prev
              </button>
              <span className="px-3 py-1">{page} of {totalPages}</span>
              <button
                onClick={() => setPage(Math.min(totalPages, page + 1))}
                disabled={page === totalPages}
                className="px-3 py-1 border border-gray-300 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

/**
 * Job Recommendations Component
 */
export const JobRecommendations = ({ userToken }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchRecommendations();
  }, [page]);

  const fetchRecommendations = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/candidate/recommendations?page=${page}&limit=10`,
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      setJobs(response.data.recommendations);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold text-gray-800 mb-4">🎯 Recommended Jobs for You</h3>
      {loading ? (
        <p className="text-gray-500">Loading recommendations...</p>
      ) : jobs.length === 0 ? (
        <p className="text-gray-500">No recommendations yet. Update your profile to get better matches!</p>
      ) : (
        <div className="space-y-3">
          {jobs.map((job) => (
            <div key={job._id} className="p-4 border border-gray-200 rounded hover:shadow-md transition">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-gray-800">{job.jobId?.title}</h4>
                  <p className="text-sm text-gray-600">{job.jobId?.location}</p>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                  {job.matchScore}% match
                </span>
              </div>
              <div className="mt-2 flex gap-2 text-xs text-gray-600">
                {job.matchingSkills?.length > 0 && (
                  <span className="bg-blue-50 px-2 py-1 rounded">Skills: {job.matchingSkills.join(', ')}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Resume Analysis Component
 */
export const ResumeAnalysis = ({ userToken }) => {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  useEffect(() => {
    fetchAnalysis();
  }, []);

  const fetchAnalysis = async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${API_URL}/candidate/resume-analysis`,
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      setAnalysis(response.data.analysis);
    } catch (error) {
      console.error('Error fetching analysis:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    try {
      const response = await axios.post(
        `${API_URL}/candidate/analyze-resume`,
        {},
        { headers: { Authorization: `Bearer ${userToken}` } }
      );
      setAnalysis(response.data.analysis);
      alert('Resume analyzed successfully!');
    } catch (error) {
      alert(error.response?.data?.message || 'Error analyzing resume');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          📄 AI Resume Analysis
        </h3>
        <button
          onClick={handleAnalyze}
          disabled={analyzing}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded transition disabled:opacity-50"
        >
          {analyzing ? 'Analyzing...' : 'Analyze Resume'}
        </button>
      </div>

      {loading ? (
        <p className="text-gray-500">Loading...</p>
      ) : analysis ? (
        <div className="space-y-4">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded">
            <p className="text-gray-600">Overall Score</p>
            <p className="text-3xl font-bold text-blue-600">{analysis.overallScore}/100</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 border border-gray-200 rounded">
              <p className="text-sm text-gray-600">Format</p>
              <p className="text-xl font-semibold">{analysis.scores.format}</p>
            </div>
            <div className="p-3 border border-gray-200 rounded">
              <p className="text-sm text-gray-600">Content</p>
              <p className="text-xl font-semibold">{analysis.scores.content}</p>
            </div>
            <div className="p-3 border border-gray-200 rounded">
              <p className="text-sm text-gray-600">Keywords</p>
              <p className="text-xl font-semibold">{analysis.scores.keywords}</p>
            </div>
            <div className="p-3 border border-gray-200 rounded">
              <p className="text-sm text-gray-600">Skills</p>
              <p className="text-xl font-semibold">{analysis.scores.skills}</p>
            </div>
          </div>
          {analysis.suggestions?.length > 0 && (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded">
              <p className="font-semibold text-gray-800 mb-2">💡 Suggestions</p>
              <ul className="space-y-2">
                {analysis.suggestions.slice(0, 3).map((sugg, idx) => (
                  <li key={idx} className="text-sm text-gray-700">
                    • {sugg.suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <p className="text-gray-500">No analysis available. Click "Analyze Resume" to get started!</p>
      )}
    </div>
  );
};

export default { ProfileBoost, ProfileViews, JobRecommendations, ResumeAnalysis };
