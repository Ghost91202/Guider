import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  FiArrowLeft, FiBriefcase, FiMapPin, FiDollarSign, FiUsers,
  FiBookmark, FiShare2, FiCheckCircle, FiAlertCircle, FiDownload,
  FiTrendingUp, FiZap, FiTarget, FiBarChart2, FiClock
} from 'react-icons/fi';
import jobAggregationAPI from '../services/jobAggregationAPI';
import AIAssistant from '../components/AIAssistant';

// @ts-ignore
function JobDetailsPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  // State management
  const [job, setJob] = useState(null);
  const [skillGap, setSkillGap] = useState(null);
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadJobDetails();
  }, [jobId]);

  const loadJobDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      // Load job details
      const jobData = await jobAggregationAPI.getJobDetails(jobId);
      if (jobData) {
        setJob(jobData);

        // Load skill gap analysis if user is logged in
        if (token) {
          try {
            const gapData = await jobAggregationAPI.analyzeSkillGapForJob(jobId);
            setSkillGap(gapData);
          } catch (e) {
            console.warn('Could not load skill gap:', e);
          }

          // Load recommended roadmap
          try {
            const roadmapData = await jobAggregationAPI.getRoadmapForJob(jobId);
            setRoadmap(roadmapData);
          } catch (e) {
            console.warn('Could not load roadmap:', e);
          }
        }
      }
    } catch (err) {
      setError('Failed to load job details');
      console.error('Error loading job:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyJob = async () => {
    if (!token) {
      navigate('/login');
      return;
    }

    setApplying(true);
    try {
      const coverLetter = prompt('Add a cover letter (optional):');
      const result = await jobAggregationAPI.applyForJob(jobId, coverLetter);
      if (result.message === 'Applied successfully') {
        setApplied(true);
        alert('Application submitted successfully!');
      }
    } catch (err) {
      alert(`Error applying: ${err.message}`);
    } finally {
      setApplying(false);
    }
  };

  const handleSaveJob = () => {
    setSaved(!saved);
    // TODO: Call API to save/unsave job
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <FiZap className="w-12 h-12 text-cyan-500 mx-auto mb-4 animate-bounce" />
          <p className="text-slate-600 text-slate-400">Loading job details...</p>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-white bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <FiAlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-slate-600 text-slate-400">Job not found</p>
          <button
            onClick={() => navigate(-1)}
            className="mt-4 px-6 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  // Calculate match percentage if skill gap exists
  const matchPercentage = skillGap?.matchPercentage || 0;
  const matchColor = matchPercentage >= 80 ? 'text-green-500' :
                     matchPercentage >= 60 ? 'text-yellow-500' : 'text-red-500';

  return (
    <div className="min-h-screen bg-white bg-slate-950 text-black text-white">
      {/* Header with back button */}
      <div className="border-b border-slate-200 border-slate-800 sticky top-0 bg-white bg-slate-950 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-cyan-600 text-cyan-400 hover:underline mb-4"
          >
            <FiArrowLeft /> Back to Jobs
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Job Details (Main) - 2 columns */}
          <div className="lg:col-span-2">
            {/* Job Header */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h1 className="text-4xl font-bold mb-2">{job.title}</h1>
                  <div className="flex gap-4 flex-wrap">
                    {job.company && (
                      <span className="flex items-center gap-2 text-lg text-slate-600 text-slate-400">
                        <FiBriefcase /> {job.company}
                      </span>
                    )}
                    {job.location && (
                      <span className="flex items-center gap-2 text-lg text-slate-600 text-slate-400">
                        <FiMapPin /> {job.location}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveJob}
                    className={`p-3 rounded-lg border transition ${
                      saved
                        ? 'bg-cyan-50 bg-cyan-900 border-cyan-300 border-cyan-700'
                        : 'bg-slate-50 bg-slate-800 border-slate-200 border-slate-700 hover:border-slate-300'
                    }`}
                  >
                    <FiBookmark className={saved ? 'text-cyan-600' : ''} />
                  </button>
                  <button className="p-3 rounded-lg border bg-slate-50 bg-slate-800 border-slate-200 border-slate-700 hover:border-slate-300">
                    <FiShare2 />
                  </button>
                </div>
              </div>

              {/* Quick info cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {job.salary && (
                  <div className="bg-slate-50 bg-slate-800 rounded-lg p-4 border border-slate-200 border-slate-700">
                    <div className="flex items-center gap-2 mb-2">
                      <FiDollarSign className="text-cyan-600" />
                      <span className="text-sm text-slate-600 text-slate-400">Salary</span>
                    </div>
                    <p className="font-semibold">{job.salary}</p>
                  </div>
                )}
                {job.jobType && (
                  <div className="bg-slate-50 bg-slate-800 rounded-lg p-4 border border-slate-200 border-slate-700">
                    <div className="flex items-center gap-2 mb-2">
                      <FiBriefcase className="text-green-600" />
                      <span className="text-sm text-slate-600 text-slate-400">Type</span>
                    </div>
                    <p className="font-semibold">{job.jobType}</p>
                  </div>
                )}
                {job.experienceMin !== undefined && (
                  <div className="bg-slate-50 bg-slate-800 rounded-lg p-4 border border-slate-200 border-slate-700">
                    <div className="flex items-center gap-2 mb-2">
                      <FiTrendingUp className="text-purple-600" />
                      <span className="text-sm text-slate-600 text-slate-400">Experience</span>
                    </div>
                    <p className="font-semibold">{job.experienceMin}-{job.experienceMax} years</p>
                  </div>
                )}
                {skillGap && (
                  <div className="bg-slate-50 bg-slate-800 rounded-lg p-4 border border-slate-200 border-slate-700">
                    <div className="flex items-center gap-2 mb-2">
                      <FiCheckCircle className={skillGap.matchPercentage >= 70 ? 'text-green-600' : 'text-yellow-600'} />
                      <span className="text-sm text-slate-600 text-slate-400">Match</span>
                    </div>
                    <p className={`font-semibold ${matchColor}`}>{skillGap.matchPercentage}%</p>
                  </div>
                )}
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-slate-200 border-slate-800 mb-6">
              <div className="flex gap-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`py-3 border-b-2 font-semibold transition ${
                    activeTab === 'overview'
                      ? 'border-cyan-600 text-cyan-600'
                      : 'border-transparent text-slate-600 text-slate-400'
                  }`}
                >
                  Overview
                </button>
                {skillGap && (
                  <button
                    onClick={() => setActiveTab('skillgap')}
                    className={`py-3 border-b-2 font-semibold transition ${
                      activeTab === 'skillgap'
                        ? 'border-cyan-600 text-cyan-600'
                        : 'border-transparent text-slate-600 text-slate-400'
                    }`}
                  >
                    Skill Gap
                  </button>
                )}
              </div>
            </div>

            {/* Tab content */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Job Description */}
                {job.jobDescription && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Job Description</h2>
                    <div className="prose dark:prose-invert max-w-none">
                      <p className="text-slate-700 text-slate-300 whitespace-pre-wrap">
                        {job.jobDescription}
                      </p>
                    </div>
                  </div>
                )}

                {/* Required Skills */}
                {job.skillsRequired && job.skillsRequired.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Required Skills</h2>
                    <div className="flex flex-wrap gap-3">
                      {job.skillsRequired.map((skill, idx) => (
                        <span
                          key={idx}
                          className="bg-cyan-50 bg-cyan-900 text-cyan-700 text-cyan-300 px-4 py-2 rounded-lg font-semibold"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Responsibilities */}
                {job.responsibilities && (
                  <div>
                    <h2 className="text-2xl font-bold mb-4">Responsibilities</h2>
                    <ul className="space-y-2">
                      {(Array.isArray(job.responsibilities)
                        ? job.responsibilities
                        : job.responsibilities.split('\n')
                      ).map((resp, idx) => (
                        <li key={idx} className="flex gap-3">
                          <FiCheckCircle className="text-green-600 mt-1 flex-shrink-0" />
                          <span className="text-slate-700 text-slate-300">{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'skillgap' && skillGap && (
              <div className="space-y-8">
                <h2 className="text-2xl font-bold">Skill Gap Analysis</h2>

                {/* Match Score */}
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 rounded-lg p-6 border border-cyan-200 border-cyan-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-600 text-slate-400 mb-2">Overall Match</p>
                      <p className={`text-4xl font-bold ${matchColor}`}>{skillGap.matchPercentage}%</p>
                    </div>
                    <div className="w-24 h-24 rounded-full border-8 border-slate-300 border-slate-700 flex items-center justify-center">
                      <svg className="w-20 h-20" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="#e5e7eb" strokeWidth="8" />
                        <circle
                          cx="50"
                          cy="50"
                          r="45"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="8"
                          strokeDasharray={`${(skillGap.matchPercentage / 100) * 283} 283`}
                          strokeLinecap="round"
                          className={matchColor}
                        />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Skills breakdown */}
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Matched Skills */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <FiCheckCircle className="text-green-600" /> Matched Skills ({skillGap.matchedSkills.length})
                    </h3>
                    <div className="space-y-2">
                      {skillGap.matchedSkills.map((skill, idx) => (
                        <div
                          key={idx}
                          className="bg-green-50 bg-green-900 border border-green-200 border-green-800 rounded-lg p-3"
                        >
                          <p className="font-semibold text-green-900 text-green-100">{skill}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Missing Skills */}
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <FiAlertCircle className="text-orange-600" /> Missing Skills ({skillGap.missingSkills.length})
                    </h3>
                    <div className="space-y-2">
                      {skillGap.missingSkills.map((skill, idx) => (
                        <div
                          key={idx}
                          className="bg-orange-50 bg-orange-900 border border-orange-200 border-orange-800 rounded-lg p-3"
                        >
                          <p className="font-semibold text-orange-900 text-orange-100">{skill}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Recommendations */}
                {skillGap.recommendations && skillGap.recommendations.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Learning Recommendations</h3>
                    <div className="space-y-3">
                      {skillGap.recommendations.map((rec, idx) => (
                        <div
                          key={idx}
                          className="bg-cyan-50 bg-cyan-900 border border-cyan-200 border-cyan-800 rounded-lg p-4"
                        >
                          <p className="font-semibold text-cyan-900 text-cyan-100 mb-1">{rec}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar - Apply and Roadmap */}
          <div className="lg:col-span-1">
            {/* Apply section */}
            <div className="bg-cyan-50 bg-cyan-900 border border-cyan-200 border-cyan-800 rounded-lg p-6 mb-6 sticky top-24">
              <button
                onClick={handleApplyJob}
                disabled={applied || applying}
                className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition ${
                  applied
                    ? 'bg-green-600 cursor-default'
                    : applying
                    ? 'bg-slate-400 cursor-wait'
                    : 'bg-cyan-600 hover:bg-cyan-700'
                }`}
              >
                {applied ? '✓ Applied' : applying ? 'Applying...' : 'Apply Now'}
              </button>
              <p className="text-sm text-slate-600 text-slate-400 mt-3 text-center">
                Save to your profile
              </p>
            </div>

            {/* Roadmap section */}
            {roadmap && (
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900 dark:to-pink-900 border border-purple-200 border-purple-800 rounded-lg p-6 mb-6">
                <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                  <FiTarget className="text-purple-600" /> Recommended Roadmap
                </h3>
                <p className="text-sm text-slate-700 text-slate-300 mb-4">{roadmap.description}</p>
                <button
                  onClick={() => navigate(`/learning-dashboard/roadmap/${roadmap._id}`)}
                  className="w-full py-2 px-4 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition flex items-center justify-center gap-2"
                >
                  View Roadmap <FiArrowLeft className="rotate-180" />
                </button>
              </div>
            )}

            {/* Job actions */}
            <div className="bg-slate-50 bg-slate-800 rounded-lg p-6 border border-slate-200 border-slate-700">
              <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => navigate(`/skill-gap-analyzer?jobId=${jobId}`)}
                  className="w-full py-2 px-4 bg-white bg-slate-700 border border-slate-200 border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-600 font-semibold transition flex items-center justify-center gap-2"
                >
                  <FiBarChart2 /> Analyze Skills
                </button>
                <button className="w-full py-2 px-4 bg-white bg-slate-700 border border-slate-200 border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-600 font-semibold transition flex items-center justify-center gap-2">
                  <FiDownload /> Save Job
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AIAssistant context="job" jobId={jobId || ''} />
    </div>
  );
}

export default JobDetailsPage;
