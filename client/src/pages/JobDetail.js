import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FiMapPin, FiDollarSign, FiClock, FiTag, FiBriefcase, FiShare2, FiBookmark, FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import JobCompatibilityCard from '../components/JobCompatibilityCard';
import RecommendedJobsSection from '../components/RecommendedJobsSection';
import CandidatePageWrapper from '../components/CandidatePageWrapper';
import { calculateJobCompatibility } from '../utils/jobCompatibility';
import { getSimilarJobs } from '../utils/jobRecommendations';

function JobDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [compatibility, setCompatibility] = useState(null);
  const [isApplied, setIsApplied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [similarJobs, setSimilarJobs] = useState([]);

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user'));
    if (userData) {
      setUser(userData);
    }

    axios.get(`http://localhost:5000/api/jobs/${id}`)
      .then(res => {
        setJob(res.data);

        // Calculate compatibility if user is logged in
        if (userData) {
          const compat = calculateJobCompatibility(userData, res.data);
          setCompatibility(compat);
        }

        // Fetch all jobs to find similar ones
        axios.get('http://localhost:5000/api/jobs?limit=100')
          .then(jobsRes => {
            const allJobs = jobsRes.data.jobs || [];
            const similar = getSimilarJobs(res.data, allJobs, 4);
            setSimilarJobs(similar);
          })
          .catch(err => console.error('Error fetching similar jobs:', err));

        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch job:', err.response?.data || err.message);
        setLoading(false);
      });

    // Check if user has already applied
    if (userData && userData._id) {
      axios.get(`http://localhost:5000/api/applications/user/${userData._id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      })
        .then(res => {
          if (res.data.applications && res.data.applications.some(app => app.job === id)) {
            setIsApplied(true);
          }
        })
        .catch(err => console.error('Error checking application:', err));
    }

    // Check if job is saved
    const savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];
    if (savedJobs.includes(id)) {
      setIsSaved(true);
    }
  }, [id]);

  const handleApply = () => {
    if (!user) {
      return navigate('/login');
    }

    const token = localStorage.getItem('token');
    axios.post(`http://localhost:5000/api/applications/${id}/apply`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(() => {
        setIsApplied(true);
        alert('Applied successfully!');
      })
      .catch(err => {
        console.error(err);
        alert('Failed to apply: ' + (err.response?.data?.message || err.message));
      });
  };

  const handleSaveJob = () => {
    const savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];
    if (isSaved) {
      const index = savedJobs.indexOf(id);
      if (index > -1) {
        savedJobs.splice(index, 1);
      }
    } else {
      savedJobs.push(id);
    }
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
    setIsSaved(!isSaved);
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center text-slate-600">Loading job details...</div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-12">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-6 transition"
        >
          <FiArrowLeft /> Back
        </button>
        <div className="text-center text-slate-600">Job not found</div>
      </div>
    );
  }

  const jobSkillsArray = Array.isArray(job.skills)
    ? job.skills
    : (job.skills || '').split(',').map(s => s.trim()).filter(Boolean);

  return (
    <CandidatePageWrapper pageTitle={job?.title || 'Job Details'}>
      <div className="space-y-8">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-8 transition"
      >
        <FiArrowLeft /> Back
      </button>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="md:col-span-2">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-slate-900 mb-3">{job.title}</h1>
            <div className="flex items-center gap-4 mb-6 text-slate-600">
              {job.company && (
                <Link
                  to={`/company/${job.company._id}`}
                  className="text-cyan-600 hover:text-cyan-700 font-semibold transition"
                >
                  {typeof job.company === 'string' ? job.company : job.company.name}
                </Link>
              )}
              <span className="text-sm">Posted 2 weeks ago</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">About This Role</h2>
            <p className="text-slate-700 leading-relaxed mb-6 whitespace-pre-wrap">{job.description}</p>
          </div>

          {/* Job Details Grid */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="flex items-center gap-3 text-slate-600 mb-2">
                <FiMapPin className="text-lg" />
                <span className="text-sm font-semibold">Location</span>
              </div>
              <p className="text-slate-900 font-medium">{job.location}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="flex items-center gap-3 text-slate-600 mb-2">
                <FiDollarSign className="text-lg" />
                <span className="text-sm font-semibold">Salary</span>
              </div>
              <p className="text-slate-900 font-medium">{job.salary || 'Not specified'}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="flex items-center gap-3 text-slate-600 mb-2">
                <FiClock className="text-lg" />
                <span className="text-sm font-semibold">Type</span>
              </div>
              <p className="text-slate-900 font-medium">{job.jobType || 'Full-time'}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="flex items-center gap-3 text-slate-600 mb-2">
                <FiBriefcase className="text-lg" />
                <span className="text-sm font-semibold">Experience</span>
              </div>
              <p className="text-slate-900 font-medium">{job.requiredExperience || '0'} years</p>
            </div>
          </div>

          {/* Required Skills */}
          {jobSkillsArray.length > 0 && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {jobSkillsArray.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-2 bg-cyan-50 text-cyan-700 rounded-full text-sm font-medium border border-cyan-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Compatibility Card */}
          {user && compatibility && (
            <JobCompatibilityCard candidateProfile={user} jobData={job} />
          )}

          {/* Apply Section */}
          <div className="bg-white border border-slate-200 rounded-lg p-6">
            {isApplied ? (
              <div className="text-center py-6">
                <FiCheckCircle className="text-4xl text-green-600 mx-auto mb-3" />
                <p className="text-slate-900 font-semibold">Applied</p>
                <p className="text-sm text-slate-600 mt-2">You've already applied to this job</p>
              </div>
            ) : (
              <button
                onClick={handleApply}
                className="w-full px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition font-semibold mb-3"
              >
                Apply Now
              </button>
            )}

            <div className="space-y-2 pt-4 border-t border-slate-200">
              <button
                onClick={handleSaveJob}
                className={`w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg transition font-medium text-sm ${
                  isSaved
                    ? 'bg-yellow-50 text-yellow-700 border border-yellow-200 hover:bg-yellow-100'
                    : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                <FiBookmark />
                {isSaved ? 'Saved' : 'Save Job'}
              </button>

              <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-slate-50 text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-100 transition font-medium text-sm">
                <FiShare2 />
                Share
              </button>
            </div>
          </div>

          {/* About Company */}
          {job.company && (
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <h3 className="font-bold text-slate-900 mb-4">About {typeof job.company === 'string' ? job.company : job.company.name}</h3>
              <p className="text-sm text-slate-600 mb-4">
                {typeof job.company === 'string'
                  ? 'Learn more about this company'
                  : (job.company.description || 'Explore this company and more job opportunities.')}
              </p>
              <Link
                to={`/company/${job.company._id || job.company}`}
                className="text-cyan-600 hover:text-cyan-700 text-sm font-medium inline-block"
              >
                View Company →
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Similar Jobs Section */}
      {similarJobs.length > 0 && (
        <RecommendedJobsSection recommendedJobs={similarJobs} title="Similar Jobs" />
      )}
      </div>
    </CandidatePageWrapper>
  );
}

export default JobDetail;
