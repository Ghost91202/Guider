// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiChevronLeft, FiChevronRight, FiGithub, FiLinkedin, FiGlobe } from 'react-icons/fi';

export default function SearchResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const filters = location.state?.filters || {};

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [error, setError] = useState('');

  useEffect(() => {
    performSearch();
  }, [currentPage]);

  const performSearch = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const searchPayload = {
        ...filters,
        page: currentPage,
        limit: 10
      };

      const response = await axios.post('/api/search/advanced-search', searchPayload, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setResults(response.data?.results || []);
      setTotalPages(response.data?.totalPages || 1);
      setTotalCount(response.data?.totalCount || 0);
    } catch (error) {
      console.error('Error performing search:', error);
      setError('Error performing search. Please try again.');
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleViewProfile = (candidateId) => {
    // Pass the search page path for back navigation (location object cannot be serialized)
    navigate(`/recruiter/candidate/${candidateId}`, { state: { from: '/search-candidates' } });
  };

  const handleBackToSearch = () => {
    navigate('/search-candidates', { state: { filters } });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleBackToSearch}
            className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 mb-4 font-medium"
          >
            <FiChevronLeft /> Back to Search
          </button>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Search Results</h1>
          <p className="text-slate-600">
            Found <span className="font-bold text-cyan-600">{totalCount}</span> candidates
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-cyan-600 border-t-transparent"></div>
            <p className="mt-4 text-slate-600">Loading results...</p>
          </div>
        ) : !results || results.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-slate-600 text-lg">No candidates found matching your criteria.</p>
            <button
              onClick={handleBackToSearch}
              className="mt-4 bg-cyan-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-cyan-700 transition"
            >
              Refine Search
            </button>
          </div>
        ) : (
          <>
            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {results.map(candidate => (
                <div key={candidate._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                  <div className="p-6">
                    {/* Candidate Header */}
                    <div className="flex items-start gap-4 mb-4">
                      {candidate.profilePicture && (
                        <img
                          src={candidate.profilePicture}
                          alt={candidate.name}
                          className="w-16 h-16 rounded-full object-cover"
                        />
                      )}
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-slate-900">{candidate.name}</h3>
                        <p className="text-cyan-600 font-medium">{candidate.title}</p>
                        <p className="text-sm text-slate-500">{candidate.currentCompany}</p>
                      </div>
                    </div>

                    {/* Basic Info */}
                    <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-slate-200">
                      <div>
                        <p className="text-sm text-slate-600">Experience</p>
                        <p className="font-bold text-slate-900">{candidate.totalExperienceYears} years</p>
                      </div>
                      <div>
                        <p className="text-sm text-slate-600">Location</p>
                        <p className="font-bold text-slate-900">{candidate.location}</p>
                      </div>
                      {candidate.expectedSalaryMin && (
                        <div>
                          <p className="text-sm text-slate-600">Salary</p>
                          <p className="font-bold text-slate-900">
                            ${candidate.expectedSalaryMin.toLocaleString()}-${candidate.expectedSalaryMax?.toLocaleString() || ''}
                          </p>
                        </div>
                      )}
                      <div>
                        <p className="text-sm text-slate-600">Notice Period</p>
                        <p className="font-bold text-slate-900 capitalize">{candidate.noticePeriod || 'N/A'}</p>
                      </div>
                    </div>

                    {/* Skills */}
                    {candidate.skillsWithExperience && candidate.skillsWithExperience.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-medium text-slate-700 mb-2">Skills</p>
                        <div className="flex flex-wrap gap-2">
                          {candidate.skillsWithExperience.slice(0, 5).map((skill, idx) => (
                            <span key={idx} className="px-3 py-1 bg-cyan-100 text-cyan-800 rounded-full text-xs font-medium">
                              {skill.skill}
                            </span>
                          ))}
                          {candidate.skillsWithExperience.length > 5 && (
                            <span className="px-3 py-1 bg-slate-100 text-slate-800 rounded-full text-xs font-medium">
                              +{candidate.skillsWithExperience.length - 5} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Work Preferences */}
                    <div className="mb-4 flex gap-3 flex-wrap">
                      {candidate.workMode && (
                        <span className="px-3 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
                          {candidate.workMode}
                        </span>
                      )}
                      {candidate.activelyLooking && (
                        <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-medium">
                          Actively Looking
                        </span>
                      )}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3 mb-4">
                      {candidate.linkedinProfile && (
                        <a
                          href={candidate.linkedinProfile}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-cyan-600 hover:text-cyan-700"
                        >
                          <FiLinkedin size={20} />
                        </a>
                      )}
                      {candidate.githubProfile && (
                        <a
                          href={candidate.githubProfile}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-700 hover:text-slate-900"
                        >
                          <FiGithub size={20} />
                        </a>
                      )}
                      {candidate.portfolioWebsite && (
                        <a
                          href={candidate.portfolioWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-purple-600 hover:text-purple-700"
                        >
                          <FiGlobe size={20} />
                        </a>
                      )}
                    </div>

                    {/* View Profile Button */}
                    <button
                      onClick={() => handleViewProfile(candidate._id)}
                      className="w-full bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-700 transition"
                    >
                      View Profile
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg font-medium text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
                >
                  <FiChevronLeft /> Previous
                </button>

                <div className="flex items-center gap-2">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum;
                    if (totalPages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= totalPages - 2) {
                      pageNum = totalPages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }

                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-10 h-10 rounded-lg font-medium transition ${
                          currentPage === pageNum
                            ? 'bg-cyan-600 text-white'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 rounded-lg font-medium text-slate-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-50 transition"
                >
                  Next <FiChevronRight />
                </button>
              </div>
            )}

            {/* Page Info */}
            <div className="mt-4 text-center text-slate-600">
              Page {currentPage} of {totalPages}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
