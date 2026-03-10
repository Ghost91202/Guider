import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiSearch, FiMapPin, FiBriefcase, FiBarChart2, FiTrendingUp, FiZap, FiTarget,
  FiArrowRight, FiArrowUp, FiDownload, FiShare2, FiExternalLink, FiAward,
  FiBook, FiClock, FiCheckCircle, FiAlertCircle, FiTrendingDown
} from 'react-icons/fi';
import jobAggregationAPI from '../services/jobAggregationAPI';

function CareerIntelligenceDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('jobs');
  const [loading, setLoading] = useState(false);

  // Search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedJobType, setSelectedJobType] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [experienceRange, setExperienceRange] = useState('');

  // Data states
  const [jobs, setJobs] = useState([]);
  const [roadmaps, setRoadmaps] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [skillGaps, setSkillGaps] = useState([]);
  const [stats, setStats] = useState({});

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedJob, setSelectedJob] = useState(null);

  // Load data on tab change
  useEffect(() => {
    loadTabData();
  }, [activeTab, currentPage]);

  const loadTabData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'jobs') {
        await loadJobs();
      } else if (activeTab === 'roadmaps') {
        await loadRoadmaps();
      } else if (activeTab === 'recommendations') {
        await loadRecommendations();
      } else if (activeTab === 'skill-gaps') {
        await loadSkillGaps();
      } else if (activeTab === 'stats') {
        await loadStats();
      }
    } finally {
      setLoading(false);
    }
  };

  const loadJobs = async () => {
    const filters = {
      keyword: searchQuery,
      jobType: selectedJobType,
      location: selectedLocation,
      skills: selectedSkills,
      experience: experienceRange,
      page: currentPage,
      limit: 10
    };

    const data = await jobAggregationAPI.searchJobs(filters);
    setJobs(data.jobs || []);
    setTotalPages(data.pages || 1);
  };

  const loadRoadmaps = async () => {
    const data = await jobAggregationAPI.getRoadmaps({
      jobRole: searchQuery,
      page: currentPage,
      limit: 10
    });
    setRoadmaps(data.roadmaps || []);
    setTotalPages(data.pages || 1);
  };

  const loadRecommendations = async () => {
    const data = await jobAggregationAPI.getRecommendations(null, 20);
    setRecommendations(data.recommendations || []);
  };

  const loadSkillGaps = async () => {
    const data = await jobAggregationAPI.getUserSkillGapAnalyses();
    setSkillGaps(data.analyses || []);
  };

  const loadStats = async () => {
    const data = await jobAggregationAPI.getAggregationStats();
    setStats(data);
  };

  const handleSearch = () => {
    setCurrentPage(1);
    loadTabData();
  };

  const analyzeJobSkillGap = async (jobId) => {
    setLoading(true);
    try {
      const analysis = await jobAggregationAPI.analyzeSkillGapForJob(jobId);
      if (analysis) {
        setSkillGaps(prev => [analysis, ...prev]);
        setActiveTab('skill-gaps');
      }
    } finally {
      setLoading(false);
    }
  };

  const getRoadmapForJob = async (jobId) => {
    setLoading(true);
    try {
      const roadmap = await jobAggregationAPI.getRoadmapForJob(jobId);
      if (roadmap) {
        setSelectedJob(roadmap);
        setActiveTab('roadmaps');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6">
            <div>
              <h1 className="text-4xl sm:text-5xl font-black text-black mb-2">Career Intelligence</h1>
              <p className="text-lg text-gray-600">AI-powered career planning, skill analysis, and job discovery</p>
            </div>
           
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1 overflow-x-auto">
            {[
              { id: 'jobs', label: 'Job Discovery', icon: FiBriefcase },
              { id: 'roadmaps', label: 'Roadmaps', icon: FiTarget },
              { id: 'recommendations', label: 'AI Recommendations', icon: FiZap },
              { id: 'skill-gaps', label: 'Skill Analysis', icon: FiBarChart2 },
              { id: 'stats', label: 'Analytics', icon: FiTrendingUp }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 sm:px-6 py-4 font-semibold text-sm sm:text-base border-b-2 transition-all flex items-center gap-2 whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-black text-black'
                      : 'border-transparent text-gray-600 hover:text-black'
                  }`}
                >
                  <Icon size={18} />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* JOBS TAB */}
        {activeTab === 'jobs' && (
          <div className="space-y-6">
            {/* Search & Filters */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              {/* Search Bar */}
              <div className="flex gap-3 flex-col sm:flex-row mb-6">
                <div className="flex-1 relative">
                  <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search jobs by title, company..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent bg-white text-black placeholder-gray-500"
                  />
                </div>
                <button
                  onClick={handleSearch}
                  disabled={loading}
                  className="px-6 py-3 bg-black hover:bg-gray-900 text-white rounded-lg font-semibold transition-colors disabled:opacity-50 whitespace-nowrap"
                >
                  {loading ? 'Searching...' : 'Search'}
                </button>
              </div>

              {/* Filters */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <select
                  value={selectedJobType}
                  onChange={(e) => setSelectedJobType(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="">Job Type</option>
                  <option value="government">Government</option>
                  <option value="private">Private</option>
                  <option value="startup">Startup</option>
                </select>

                <input
                  type="text"
                  placeholder="Location"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-black placeholder-gray-500"
                />

                <select
                  value={experienceRange}
                  onChange={(e) => setExperienceRange(e.target.value)}
                  className="px-4 py-3 border border-gray-300 rounded-lg bg-white text-black focus:outline-none focus:ring-2 focus:ring-black"
                >
                  <option value="">Experience</option>
                  <option value="0-2">0-2 years</option>
                  <option value="2-5">2-5 years</option>
                  <option value="5-10">5-10 years</option>
                  <option value="10+">10+ years</option>
                </select>

                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedJobType('');
                    setSelectedLocation('');
                    setExperienceRange('');
                    setCurrentPage(1);
                  }}
                  className="px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 hover:bg-gray-50 font-semibold transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>

            {/* Jobs Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {jobs.length > 0 ? (
                jobs.map(job => (
                  <div
                    key={job._id}
                    className="bg-white border border-gray-200 rounded-lg p-6 hover:border-black hover:shadow-lg transition-all duration-300 cursor-pointer group"
                  >
                    {/* Job Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1 pr-3">
                        <h3 className="text-lg font-bold text-black mb-1 group-hover:text-gray-700">{job.title}</h3>
                        <p className="text-sm text-gray-600 group-hover:text-gray-900">{job.company}</p>
                      </div>
                      <span className="px-3 py-1 bg-gray-900 text-white text-xs font-semibold rounded-full whitespace-nowrap">
                        {job.jobType}
                      </span>
                    </div>

                    {/* Job Details */}
                    <div className="space-y-2 mb-4 text-sm text-gray-600 border-b border-gray-200 pb-4">
                      <div className="flex items-center gap-2">
                        <FiMapPin size={16} />
                        <span>{job.location || 'Remote'}</span>
                      </div>
                      {job.salaryMin && (
                        <div className="font-semibold text-black">
                          ₹{job.salaryMin}K - ₹{job.salaryMax}K
                        </div>
                      )}
                    </div>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.skillsRequired.slice(0, 3).map((skill, idx) => (
                        <span key={idx} className="px-2.5 py-1 text-xs font-medium bg-gray-200 text-gray-800 rounded-full">
                          {skill}
                        </span>
                      ))}
                      {job.skillsRequired.length > 3 && (
                        <span className="px-2.5 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded-full">
                          +{job.skillsRequired.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Actions */}
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        className="px-3 py-2 text-sm font-semibold border border-gray-300 rounded-lg text-gray-900 hover:bg-gray-50 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          analyzeJobSkillGap(job._id);
                        }}
                      >
                        Analyze
                      </button>
                      <button
                        className="px-3 py-2 text-sm font-semibold bg-black text-white rounded-lg hover:bg-gray-900 transition-colors"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/job/${job._id}`);
                        }}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full text-center py-16">
                  <FiBriefcase size={48} className="mx-auto text-gray-300 mb-4" />
                  <p className="text-gray-600 text-lg">No jobs found. Try adjusting your search filters.</p>
                </div>
              )}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 py-8">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(prev => prev - 1)}
                  className="px-4 py-2 border border-gray-300 text-black rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                >
                  Previous
                </button>
                <span className="text-gray-600 font-medium">
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage(prev => prev + 1)}
                  className="px-4 py-2 border border-gray-300 text-black rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                >
                  Next
                </button>
              </div>
            )}
          </div>
        )}

          {/* ROADMAPS TAB */}
          {activeTab === 'roadmaps' && (
            <div className="space-y-6">
            <div className="bg-white border border-gray-200 rounded-lg p-8 text-center">
              <FiTarget size={64} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-2xl font-bold text-black mb-2">Build Your Career Roadmap</h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Create a personalized learning plan tailored to your target role, current skills, and timeline.
              </p>
              <button
                onClick={() => navigate('/advanced-career-roadmap-builder')}
                className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-lg font-bold hover:bg-gray-900 transition-colors"
              >
                <FiTarget size={24} />
                Launch Roadmap Builder
                <FiArrowRight size={24} />
              </button>
            </div>

            {roadmaps.length > 0 && (
              <div>
                <h3 className="text-2xl font-bold text-black mb-6">Your Roadmaps</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {roadmaps.map(roadmap => (
                    <div key={roadmap._id} className="bg-white border border-gray-200 rounded-lg p-6 hover:border-black hover:shadow-lg transition-all duration-300">
                      <h4 className="text-lg font-bold text-black mb-2">{roadmap.jobRole}</h4>
                      <p className="text-sm text-gray-600 mb-4">{roadmap.description}</p>

                      <div className="space-y-3 mb-4 py-4 border-t border-b border-gray-200">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Duration:</span>
                          <span className="text-sm font-semibold text-black">{roadmap.estimatedDuration} weeks</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">Skills:</span>
                          <span className="text-sm font-semibold text-black">{roadmap.skillsRequired?.length || 0}</span>
                        </div>
                      </div>

                      <button
                        className="w-full px-4 py-3 font-semibold bg-black hover:bg-gray-900 text-white rounded-lg transition-colors"
                        onClick={() => navigate(`/advanced-career-roadmap-builder/${roadmap._id}`)}
                      >
                        View & Edit
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* RECOMMENDATIONS TAB */}
        {activeTab === 'recommendations' && (
          <div className="space-y-4">
            {recommendations.length > 0 ? (
              recommendations.map(rec => (
                <div key={rec._id} className="bg-white border border-gray-200 rounded-lg p-6 hover:border-black hover:shadow-md transition-all duration-300">
                  <div className="flex justify-between items-start mb-3 gap-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-bold text-black">{rec.itemTitle || rec.reason}</h4>
                    </div>
                    <span className="px-3 py-1 text-xs font-semibold bg-gray-900 text-white rounded-full whitespace-nowrap">
                      {rec.recommendationType}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{rec.reason}</p>

                  <div className="flex justify-between items-center gap-4 pt-4 border-t border-gray-200">
                    <div>
                      <span className="text-xs text-gray-600">Relevance</span>
                      <div className="font-bold text-black text-lg">{rec.relevanceScore}%</div>
                    </div>
                    <button className="px-4 py-2 font-semibold bg-black hover:bg-gray-900 text-white rounded-lg transition-colors text-sm">
                      Learn More
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 bg-white border border-gray-200 rounded-lg">
                <FiZap size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600 text-lg">No recommendations yet. Complete assessments to get AI-powered suggestions.</p>
              </div>
            )}
          </div>
        )}

        {/* SKILL GAPS TAB */}
        {activeTab === 'skill-gaps' && (
          <div className="space-y-4">
            {skillGaps.length > 0 ? (
              skillGaps.map(gap => (
                <div key={gap._id} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:border-black hover:shadow-lg transition-all duration-300">
                  <div className="bg-black px-6 py-4 flex justify-between items-center">
                    <h4 className="text-xl font-bold text-white">{gap.targetRole}</h4>
                    <div className="text-right">
                      <div className="text-4xl font-bold text-white">{gap.readinessScore}%</div>
                      <div className="text-xs font-semibold text-gray-300 capitalize">{gap.readinessLevel}</div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-black h-2 rounded-full transition-all duration-500"
                        style={{ width: `${gap.readinessScore}%` }}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                        <p className="text-xs text-gray-600 font-medium mb-1">Missing Skills</p>
                        <p className="text-2xl font-bold text-black">{gap.missingSkills?.length || 0}</p>
                      </div>
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                        <p className="text-xs text-gray-600 font-medium mb-1">Learning Time</p>
                        <p className="text-2xl font-bold text-black">{gap.estimatedPreparationWeeks || 0}w</p>
                      </div>
                    </div>

                    {gap.missingSkills && gap.missingSkills.length > 0 && (
                      <div>
                        <h5 className="text-sm font-bold text-black mb-3">Skills to Learn:</h5>
                        <div className="flex flex-wrap gap-2">
                          {gap.missingSkills.slice(0, 6).map((skill, idx) => (
                            <span key={idx} className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded-lg text-gray-700 bg-white hover:border-black transition-colors">
                              {typeof skill === 'string' ? skill : skill.skill}
                            </span>
                          ))}
                          {gap.missingSkills.length > 6 && (
                            <span className="px-3 py-1.5 text-xs font-medium border border-gray-300 rounded-lg text-gray-700 bg-white">
                              +{gap.missingSkills.length - 6} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    <button className="w-full px-4 py-3 font-semibold bg-black hover:bg-gray-900 text-white rounded-lg transition-colors flex items-center justify-center gap-2">
                      <FiTarget size={18} />
                      Create Learning Path
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16 bg-white border border-gray-200 rounded-lg">
                <FiBarChart2 size={48} className="mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600 text-lg">Analyze a job to see skill gaps and get a personalized learning path.</p>
              </div>
            )}
          </div>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === 'stats' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: 'Total Jobs', value: stats.totalJobs || 0, icon: FiBriefcase },
                { label: 'Job Types', value: stats.byType?.length || 0, icon: FiBarChart2 },
                { label: 'Data Sources', value: stats.bySource?.length || 0, icon: FiTrendingUp }
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div key={idx} className="bg-white border border-gray-200 rounded-lg p-6 hover:border-black transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
                        <h3 className="text-4xl font-bold text-black">
                          {stat.value}
                        </h3>
                      </div>
                      <Icon size={32} className="text-gray-300" />
                    </div>
                    <div className="h-1 w-full bg-gray-200 rounded-full">
                      <div className="h-full rounded-full bg-black" style={{width: '75%'}} />
                    </div>
                  </div>
                );
              })}
            </div>

            {stats.byType && stats.byType.length > 0 && (
              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h4 className="text-xl font-bold text-black mb-6">Jobs by Type</h4>
                <div className="space-y-4">
                  {stats.byType.map((item, idx) => {
                    const maxCount = Math.max(...stats.byType.map(i => i.count));
                    const percentage = (item.count / maxCount) * 100;
                    return (
                      <div key={idx}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-semibold text-black capitalize">{item._id}</span>
                          <span className="text-sm font-bold text-gray-800">{item.count}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-black h-2 rounded-full transition-all duration-500"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="bg-black border border-gray-700 rounded-lg p-8 text-white">
              <div className="flex items-center gap-4 mb-4">
                <FiTrendingUp size={32} className="text-white" />
                <h4 className="text-2xl font-bold">Career Intelligence Metrics</h4>
              </div>
              <p className="text-gray-300 mb-6">
                The Career Intelligence Platform tracks {stats.totalJobs || 0} job opportunities across {stats.bySource?.length || 0} premium data sources. Use these insights to identify market trends, discover in-demand skills, and plan your career with precision.
              </p>
              <button className="px-6 py-3 bg-white hover:bg-gray-200 text-black font-semibold rounded-lg transition-colors">
                Download Full Report
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CareerIntelligenceDashboard;
