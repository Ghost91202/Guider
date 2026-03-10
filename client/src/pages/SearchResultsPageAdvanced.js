// @ts-nocheck
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiChevronLeft, FiChevronRight, FiGithub, FiLinkedin, FiGlobe, FiCheck } from 'react-icons/fi';
import CandidatePreviewModal from '../components/CandidatePreviewModal';

export default function SearchResultsPageAdvanced() {
  const location = useLocation();
  const navigate = useNavigate();
  const filters = location.state?.filters || {};

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [error, setError] = useState('');

  // Bulk selection
  const [selectedCandidates, setSelectedCandidates] = useState(new Set());
  const [showBulkActions, setShowBulkActions] = useState(false);

  // Preview modal
  const [previewCandidate, setPreviewCandidate] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  // View mode
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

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

  const handleSelectCandidate = (candidateId) => {
    const newSelected = new Set(selectedCandidates);
    if (newSelected.has(candidateId)) {
      newSelected.delete(candidateId);
    } else {
      newSelected.add(candidateId);
    }
    setSelectedCandidates(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedCandidates.size === results.length) {
      setSelectedCandidates(new Set());
    } else {
      setSelectedCandidates(new Set(results.map(r => r._id)));
    }
  };

  const handleBulkShortlist = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        '/api/recruiter/shortlist/bulk',
        {
          candidateIds: Array.from(selectedCandidates),
          jobId: filters.jobId || null
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(`${selectedCandidates.size} candidates added to shortlist`);
      setSelectedCandidates(new Set());
    } catch (error) {
      console.error('Error bulk shortlisting:', error);
      alert('Error shortlisting candidates');
    }
  };

  const handleBulkExport = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        '/api/recruiter/export/csv',
        {
          candidateIds: Array.from(selectedCandidates)
        },
        {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'blob'
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'candidates.csv');
      document.body.appendChild(link);
      link.click();
      link.parentChild.removeChild(link);
    } catch (error) {
      console.error('Error exporting:', error);
      alert('Error exporting candidates');
    }
  };

  const handlePreview = (candidate) => {
    setPreviewCandidate(candidate);
    setShowPreview(true);
  };

  const handleViewProfile = (candidateId) => {
    navigate(`/recruiter/candidate/${candidateId}`, { state: { from: '/search-candidates' } });
  };

  const handleBackToSearch = () => {
    navigate('/search-candidates', { state: { filters } });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={handleBackToSearch}
            className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 mb-4 font-medium"
          >
            <FiChevronLeft /> Back to Search
          </button>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">Search Results</h1>
              <p className="text-slate-600">
                Found <span className="font-bold text-cyan-600">{totalCount}</span> candidates
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  viewMode === 'grid'
                    ? 'bg-cyan-600 text-white'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                }`}
              >
                Grid View
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  viewMode === 'list'
                    ? 'bg-cyan-600 text-white'
                    : 'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50'
                }`}
              >
                List View
              </button>
            </div>
          </div>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        )}

        {/* Bulk Actions Bar */}
        {selectedCandidates.size > 0 && (
          <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-4 mb-6 sticky top-20 z-40">
            <div className="flex justify-between items-center">
              <span className="font-medium text-cyan-900">
                {selectedCandidates.size} candidate{selectedCandidates.size !== 1 ? 's' : ''} selected
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handleBulkShortlist}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition"
                >
                  Shortlist ({selectedCandidates.size})
                </button>
                <button
                  onClick={handleBulkExport}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition"
                >
                  Export CSV
                </button>
                <button
                  onClick={() => setSelectedCandidates(new Set())}
                  className="px-4 py-2 bg-slate-400 text-white rounded-lg font-medium hover:bg-slate-500 transition"
                >
                  Clear Selection
                </button>
              </div>
            </div>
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
            {/* Selection Header */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex items-center gap-4">
              <input
                type="checkbox"
                checked={selectedCandidates.size === results.length && results.length > 0}
                onChange={handleSelectAll}
                className="w-5 h-5 cursor-pointer"
              />
              <span className="text-slate-700 font-medium">
                {selectedCandidates.size === results.length && results.length > 0
                  ? 'All selected'
                  : 'Select all on this page'}
              </span>
            </div>

            {/* Results */}
            {viewMode === 'grid' ? (
              // Grid View
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {results.map(candidate => (
                  <div key={candidate._id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition relative">
                    {/* Selection Checkbox */}
                    <div className="absolute top-3 left-3 z-10">
                      <input
                        type="checkbox"
                        checked={selectedCandidates.has(candidate._id)}
                        onChange={() => handleSelectCandidate(candidate._id)}
                        className="w-5 h-5 cursor-pointer"
                      />
                    </div>

                    <div className="p-6 pt-10">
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
                          <p className="text-cyan-600 font-medium text-sm">{candidate.title}</p>
                          <p className="text-xs text-slate-500">{candidate.currentCompany}</p>
                        </div>
                      </div>

                      {/* Basic Info */}
                      <div className="grid grid-cols-2 gap-3 mb-4 pb-4 border-b border-slate-200">
                        <div>
                          <p className="text-xs text-slate-600">Experience</p>
                          <p className="font-bold text-slate-900">{candidate.totalExperienceYears}y</p>
                        </div>
                        <div>
                          <p className="text-xs text-slate-600">Location</p>
                          <p className="font-bold text-slate-900 text-sm">{candidate.location}</p>
                        </div>
                        {candidate.expectedSalaryMin && (
                          <div className="col-span-2">
                            <p className="text-xs text-slate-600">Salary</p>
                            <p className="font-bold text-slate-900 text-sm">
                              ${(candidate.expectedSalaryMin / 1000).toFixed(0)}K - ${(candidate.expectedSalaryMax / 1000).toFixed(0)}K
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Skills */}
                      {candidate.skillsWithExperience && candidate.skillsWithExperience.length > 0 && (
                        <div className="mb-4">
                          <p className="text-xs font-medium text-slate-700 mb-2">Top Skills</p>
                          <div className="flex flex-wrap gap-1">
                            {candidate.skillsWithExperience.slice(0, 3).map((skill, idx) => (
                              <span key={idx} className="px-2 py-1 bg-cyan-100 text-cyan-800 rounded text-xs font-medium">
                                {skill.skill}
                              </span>
                            ))}
                            {candidate.skillsWithExperience.length > 3 && (
                              <span className="px-2 py-1 bg-slate-100 text-slate-800 rounded text-xs font-medium">
                                +{candidate.skillsWithExperience.length - 3}
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Social Links */}
                      <div className="flex gap-2 mb-4 py-3 border-t border-slate-200">
                        {candidate.linkedin && (
                          <a href={candidate.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-cyan-700">
                            <FiLinkedin size={18} />
                          </a>
                        )}
                        {candidate.github && (
                          <a href={candidate.github} target="_blank" rel="noopener noreferrer" className="text-slate-700 hover:text-slate-900">
                            <FiGithub size={18} />
                          </a>
                        )}
                        {candidate.portfolio && (
                          <a href={candidate.portfolio} target="_blank" rel="noopener noreferrer" className="text-cyan-600 hover:text-cyan-700">
                            <FiGlobe size={18} />
                          </a>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <button
                          onClick={() => handlePreview(candidate)}
                          className="flex-1 px-3 py-2 bg-cyan-100 text-cyan-600 rounded font-medium hover:bg-cyan-200 transition text-sm"
                        >
                          Preview
                        </button>
                        <button
                          onClick={() => handleViewProfile(candidate._id)}
                          className="flex-1 px-3 py-2 bg-cyan-600 text-white rounded font-medium hover:bg-cyan-700 transition text-sm"
                        >
                          View Profile
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              // List View
              <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
                {results.map((candidate, idx) => (
                  <div
                    key={candidate._id}
                    className={`p-4 flex items-center gap-4 hover:bg-slate-50 transition ${idx !== results.length - 1 ? 'border-b border-slate-200' : ''}`}
                  >
                    <input
                      type="checkbox"
                      checked={selectedCandidates.has(candidate._id)}
                      onChange={() => handleSelectCandidate(candidate._id)}
                      className="w-5 h-5 cursor-pointer"
                    />
                    {candidate.profilePicture && (
                      <img
                        src={candidate.profilePicture}
                        alt={candidate.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <h3 className="font-bold text-slate-900">{candidate.name}</h3>
                      <p className="text-sm text-slate-600">{candidate.title} at {candidate.currentCompany}</p>
                    </div>
                    <div className="text-right text-sm text-slate-600 min-w-[120px]">
                      <p>{candidate.totalExperienceYears}y exp</p>
                      <p>{candidate.location}</p>
                    </div>
                    <button
                      onClick={() => handlePreview(candidate)}
                      className="px-4 py-2 bg-cyan-100 text-cyan-600 rounded font-medium hover:bg-cyan-200 transition"
                    >
                      Preview
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-8">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-white border border-slate-300 rounded-lg font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  <FiChevronLeft className="inline mr-2" /> Previous
                </button>

                <div className="flex gap-2">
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
                        className={`px-3 py-2 rounded-lg font-medium transition ${
                          currentPage === pageNum
                            ? 'bg-cyan-600 text-white'
                            : 'bg-white border border-slate-300 hover:bg-slate-50'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-white border border-slate-300 rounded-lg font-medium hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
                >
                  Next <FiChevronRight className="inline ml-2" />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Preview Modal */}
      <CandidatePreviewModal
        candidate={previewCandidate}
        isOpen={showPreview}
        onClose={() => setShowPreview(false)}
        onViewProfile={handleViewProfile}
        onShortlist={() => {
          performSearch();
          handleSelectCandidate(previewCandidate._id);
        }}
        onContact={(candidateId, method) => {
          navigate(`/contact-candidate/${candidateId}?method=${method}`);
        }}
      />
    </div>
  );
}
