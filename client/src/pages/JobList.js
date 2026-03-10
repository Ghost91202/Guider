import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FiSearch,
  FiMapPin,
  FiDollarSign,
  FiClock,
  FiHeart,
  FiArrowRight,
  FiChevronLeft,
  FiChevronRight,
  FiSliders,
  FiTrendingUp,
  FiBookmark,
  FiShare2,
  FiFilter,
} from 'react-icons/fi';
import { apiGet, startHealthMonitoring, stopHealthMonitoring } from '../utils/api';

function JobList() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [jobType, setJobType] = useState('');
  const [experience, setExperience] = useState('');
  const [workMode, setWorkMode] = useState('');
  const [sortBy, setSortBy] = useState('latest');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [showFilters, setShowFilters] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [savedJobs, setSavedJobs] = useState(() => {
    try {
      const saved = localStorage.getItem('savedJobs');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const limit = 12;

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = { page, limit, sort: sortBy };
      if (search) params.search = search;
      if (location) params.location = location;
      if (salary) params.salary = salary;
      if (jobType) params.jobType = jobType;
      if (experience) params.experience = experience;
      if (workMode) params.workMode = workMode;

      const response = await apiGet('/jobs', { params });
      setJobs(response.data.jobs || []);
      setTotal(response.data.total || 0);
      setError(null); // Clear any previous errors
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
      setJobs([]);
      setError('Unable to load jobs right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, [page, sortBy]);

  useEffect(() => {
    // Start health monitoring when component mounts
    startHealthMonitoring();

    // Cleanup when component unmounts
    return () => {
      stopHealthMonitoring();
    };
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchJobs();
  };

  const toggleSaveJob = (jobId) => {
    const updated = savedJobs.includes(jobId)
      ? savedJobs.filter(id => id !== jobId)
      : [...savedJobs, jobId];
    setSavedJobs(updated);
    localStorage.setItem('savedJobs', JSON.stringify(updated));
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Search Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-8 border-b border-cyan-800">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-2">Find Your Perfect Job</h1>
          <p className="text-cyan-100 mb-6">Discover opportunities that match your skills and ambitions</p>

          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="flex-1 relative">
                <FiSearch className="absolute left-4 top-4 text-cyan-200 text-xl" />
                <input
                  type="text"
                  placeholder="Job title, keywords, or company"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-cyan-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-white bg-cyan-50 text-slate-900 placeholder-gray-500"
                />
              </div>
              <div className="flex-1 relative">
                <FiMapPin className="absolute left-4 top-4 text-cyan-200 text-xl" />
                <input
                  type="text"
                  placeholder="City or country"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 border border-cyan-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-white bg-cyan-50 text-slate-900 placeholder-gray-500"
                />
              </div>
              <button
                type="submit"
                className="bg-white text-cyan-600 px-8 py-3 rounded-lg hover:bg-cyan-50 font-bold transition flex items-center justify-center gap-2 whitespace-nowrap shadow-lg hover:shadow-xl"
              >
                <FiSearch className="text-lg" /> Search
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Stats and Filter Toggle */}
      <div className="bg-white border-b border-slate-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-6">
              <div className="text-sm">
                <span className="text-slate-600">Found </span>
                <span className="font-bold text-lg text-slate-900">{total}</span>
                <span className="text-slate-600"> jobs</span>
              </div>
              {(search || location) && (
                <button
                  onClick={() => {
                    setSearch('');
                    setLocation('');
                    setPage(1);
                  }}
                  className="text-sm text-cyan-600 hover:text-cyan-700 font-medium"
                >
                  Clear filters
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 text-slate-700 font-medium transition md:hidden"
            >
              <FiFilter className="text-lg" /> Filters
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div
            className={`${
              showFilters ? 'block' : 'hidden'
            } md:block bg-white rounded-lg p-6 border border-slate-200 h-fit`}
          >
            <h3 className="text-lg font-bold text-slate-900 mb-6">Filters</h3>

            {/* Salary Range */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Salary Range
              </label>
              <select
                value={salary}
                onChange={(e) => {
                  setSalary(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
              >
                <option value="">Any Salary</option>
                <option value="0-50000">$0 - $50,000</option>
                <option value="50000-100000">$50,000 - $100,000</option>
                <option value="100000-150000">$100,000 - $150,000</option>
                <option value="150000+">$150,000+</option>
              </select>
            </div>

            {/* Job Type */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Job Type
              </label>
              <select
                value={jobType}
                onChange={(e) => {
                  setJobType(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
              >
                <option value="">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
              </select>
            </div>

            {/* Work Mode */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Work Mode
              </label>
              <select
                value={workMode}
                onChange={(e) => {
                  setWorkMode(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
              >
                <option value="">All Modes</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Onsite">Onsite</option>
              </select>
            </div>

            {/* Experience Level */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-slate-700 mb-3">
                Experience Level
              </label>
              <select
                value={experience}
                onChange={(e) => {
                  setExperience(e.target.value);
                  setPage(1);
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
              >
                <option value="">All Levels</option>
                <option value="Entry">Entry Level</option>
                <option value="Mid">Mid Level</option>
                <option value="Senior">Senior Level</option>
                <option value="Executive">Executive</option>
              </select>
            </div>

            {/* Clear Filters */}
            {(search || location || salary || jobType || experience || workMode) && (
              <button
                onClick={() => {
                  setSearch('');
                  setLocation('');
                  setSalary('');
                  setJobType('');
                  setExperience('');
                  setWorkMode('');
                  setPage(1);
                }}
                className="w-full text-center text-sm text-cyan-600 hover:text-cyan-700 font-semibold py-2 border-t border-slate-200 pt-6"
              >
                Clear All Filters
              </button>
            )}
          </div>

          {/* Job Listings */}
          <div className="md:col-span-3">
            {/* Sorting */}
            <div className="mb-6 flex justify-between items-center">
              <p className="text-slate-600 font-medium">
                Showing <span className="font-bold">{jobs.length}</span> of{' '}
                <span className="font-bold">{total}</span> jobs
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
              >
                <option value="latest">Latest</option>
                <option value="salary-high">Highest Salary</option>
                <option value="salary-low">Lowest Salary</option>
                <option value="relevance">Most Relevant</option>
              </select>
            </div>

            {/* Job Cards */}
            {loading ? (
              <div className="bg-white rounded-lg p-12 text-center border border-slate-200">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
                <p className="text-slate-600">Loading jobs...</p>
              </div>
            ) : error ? (
              <div className="bg-white rounded-lg p-12 text-center border border-slate-200">
                <div className="text-red-500 text-6xl mb-4">⚠️</div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">Unable to Load Jobs</h3>
                <p className="text-slate-600 mb-6">{error}</p>
                <button
                  onClick={fetchJobs}
                  className="bg-cyan-600 text-white px-6 py-3 rounded-lg hover:bg-cyan-700 font-semibold transition"
                >
                  Try Again
                </button>
              </div>
            ) : jobs.length > 0 ? (
              <div className="space-y-4 mb-8">
                {jobs.map((job) => (
                  <div
                    key={job._id}
                    className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-xl hover:border-cyan-300 transition-all group overflow-hidden"
                  >
                    {/* Header with Job Type Badge */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-semibold bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full">
                            {job.jobType || 'Full-time'}
                          </span>
                          {job.salary && (
                            <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
                              {job.salary}
                            </span>
                          )}
                        </div>
                        <Link
                          to={`/job/${job._id}`}
                          className="text-xl font-bold text-slate-900 group-hover:text-cyan-600 transition line-clamp-2"
                        >
                          {job.title}
                        </Link>
                        <div className="mt-2 flex items-center gap-2">
                          <p className="text-slate-600 font-semibold">{job.company?.name || 'Company not specified'}</p>
                          {job.company?.location && (
                            <span className="text-slate-500 text-sm">•</span>
                          )}
                          {job.company?.location && (
                            <p className="text-slate-500 text-sm">{job.company.location}</p>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => toggleSaveJob(job._id)}
                        className={`p-2 rounded-lg transition flex-shrink-0 ${
                          savedJobs.includes(job._id)
                            ? 'bg-yellow-100 text-yellow-600'
                            : 'bg-slate-100 text-slate-400 hover:text-yellow-600 hover:bg-yellow-50'
                        }`}
                        title={savedJobs.includes(job._id) ? 'Saved' : 'Save job'}
                      >
                        <FiBookmark className="text-xl" fill={savedJobs.includes(job._id) ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    {/* Job Details Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4 py-3 border-y border-slate-100">
                      <div className="flex items-center gap-2 text-slate-700">
                        <FiMapPin className="flex-shrink-0 text-cyan-600" />
                        <span className="text-sm font-medium">{job.location || 'Remote'}</span>
                      </div>
                      {job.salary && (
                        <div className="flex items-center gap-2 text-slate-700">
                          <FiDollarSign className="flex-shrink-0 text-green-600" />
                          <span className="text-sm font-medium">{job.salary}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-slate-700">
                        <FiClock className="flex-shrink-0 text-orange-600" />
                        <span className="text-sm font-medium">{job.jobType || 'Full-time'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-500">
                        <span className="text-sm">
                          {job.createdAt ? new Date(job.createdAt).toLocaleDateString() : 'Recently'}
                        </span>
                      </div>
                    </div>

                    {/* Description Preview */}
                    {job.description && (
                      <p className="text-slate-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                        {job.description}
                      </p>
                    )}

                    {/* Skills Tags */}
                    {job.skills && typeof job.skills === 'string' && (
                      <div className="flex flex-wrap gap-2 mb-6">
                        {job.skills.split(',').slice(0, 4).map((skill, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-gradient-to-r from-blue-50 to-blue-100 text-cyan-700 px-3 py-1.5 rounded-full font-medium border border-cyan-200"
                          >
                            {skill.trim()}
                          </span>
                        ))}
                        {job.skills.split(',').length > 4 && (
                          <span className="text-xs text-slate-500 px-3 py-1.5">
                            +{job.skills.split(',').length - 4} more
                          </span>
                        )}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 border-t border-slate-100">
                      <Link
                        to={`/job/${job._id}`}
                        className="flex-1 bg-cyan-600 text-white py-2.5 rounded-lg hover:bg-cyan-700 font-semibold transition text-center flex items-center justify-center gap-2 group/btn"
                      >
                        View Details
                        <FiArrowRight className="text-lg group-hover/btn:translate-x-0.5 transition" />
                      </Link>
                      <button className="p-2.5 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition" title="Share job">
                        <FiShare2 className="text-lg" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-lg p-12 text-center border border-slate-200">
                <p className="text-slate-600 text-lg">No jobs found matching your criteria.</p>
                <p className="text-slate-500 mt-2">Try adjusting your filters or search terms.</p>
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2">
                <button
                  onClick={() => setPage(Math.max(1, page - 1))}
                  disabled={page === 1}
                  className="p-2 border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiChevronLeft />
                </button>
                {[...Array(totalPages)].map((_, idx) => {
                  const pageNum = idx + 1;
                  if (pageNum >= page - 1 && pageNum <= page + 1) {
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setPage(pageNum)}
                        className={`px-4 py-2 rounded-lg font-semibold transition ${
                          pageNum === page
                            ? 'bg-cyan-600 text-white'
                            : 'border border-slate-300 hover:bg-slate-100'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  }
                  if (pageNum === page - 2 || pageNum === page + 2) {
                    return (
                      <span key={pageNum} className="text-slate-400">
                        ...
                      </span>
                    );
                  }
                  return null;
                })}
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="p-2 border border-slate-300 rounded-lg hover:bg-slate-100 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiChevronRight />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobList;
