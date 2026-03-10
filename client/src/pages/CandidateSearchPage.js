import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiSearch, FiChevronDown, FiX } from 'react-icons/fi';

export default function CandidateSearchPage() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    keyword: '',
    useBooleanSearch: false,
    booleanQuery: '',
    minExperience: 0,
    maxExperience: 20,
    industries: [],
    mandatorySkills: [],
    optionalSkills: [],
    salaryMin: 0,
    salaryMax: 300000,
    noticePeriod: '',
    workMode: '',
    activelyLooking: false,
    sortBy: 'relevance'
  });

  const [filterMetadata, setFilterMetadata] = useState(null);
  const [savedSearches, setSavedSearches] = useState([]);
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [searchName, setSearchName] = useState('');
  const [filtersExpanded, setFiltersExpanded] = useState(true);

  useEffect(() => {
    fetchFilterMetadata();
    fetchSavedSearches();
  }, []);

  const fetchFilterMetadata = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/search/search-filters', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFilterMetadata(response.data);
    } catch (error) {
      console.error('Error fetching filters:', error);
    }
  };

  const fetchSavedSearches = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/search/saved-searches', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSavedSearches(response.data);
    } catch (error) {
      console.error('Error fetching saved searches:', error);
    }
  };

  const handleSearch = () => {
    navigate('/search-results', { state: { filters } });
  };

  const handleSaveSearch = async () => {
    if (!searchName.trim()) {
      alert('Please enter a search name');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        '/api/search/save-search',
        { name: searchName, filters },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setShowSaveModal(false);
      setSearchName('');
      fetchSavedSearches();
      alert('Search saved successfully!');
    } catch (error) {
      console.error('Error saving search:', error);
      alert('Error saving search');
    }
  };

  const loadSavedSearch = (savedSearch) => {
    setFilters(savedSearch.filters);
  };

  const resetFilters = () => {
    setFilters({
      keyword: '',
      useBooleanSearch: false,
      booleanQuery: '',
      minExperience: 0,
      maxExperience: 20,
      industries: [],
      mandatorySkills: [],
      optionalSkills: [],
      salaryMin: 0,
      salaryMax: 300000,
      noticePeriod: '',
      workMode: '',
      activelyLooking: false,
      sortBy: 'relevance'
    });
  };

  const toggleSkill = (skill, type) => {
    if (type === 'mandatory') {
      setFilters(prev => ({
        ...prev,
        mandatorySkills: prev.mandatorySkills.includes(skill)
          ? prev.mandatorySkills.filter(s => s !== skill)
          : [...prev.mandatorySkills, skill]
      }));
    } else {
      setFilters(prev => ({
        ...prev,
        optionalSkills: prev.optionalSkills.includes(skill)
          ? prev.optionalSkills.filter(s => s !== skill)
          : [...prev.optionalSkills, skill]
      }));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Find Candidates</h1>
          <p className="text-slate-600">Search and filter through your candidate pool</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className={`lg:col-span-1 ${filtersExpanded ? 'block' : 'hidden lg:block'}`}>
            <button
              onClick={() => setFiltersExpanded(!filtersExpanded)}
              className="mb-4 w-full lg:hidden bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-700 transition"
            >
              {filtersExpanded ? 'Hide Filters' : 'Show Filters'}
            </button>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-slate-900">Filters</h2>
                <button
                  onClick={resetFilters}
                  className="text-sm text-cyan-600 hover:text-cyan-700 font-medium"
                >
                  Reset All
                </button>
              </div>

              {/* Basic Filters */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Keyword
                  </label>
                  <input
                    type="text"
                    value={filters.keyword}
                    onChange={(e) => setFilters({ ...filters, keyword: e.target.value })}
                    placeholder="Search by skill, title..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.useBooleanSearch}
                    onChange={(e) => setFilters({ ...filters, useBooleanSearch: e.target.checked })}
                    className="h-4 w-4 text-cyan-600"
                  />
                  <label className="ml-2 text-sm text-slate-700">Boolean Search</label>
                </div>

                {filters.useBooleanSearch && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Query: (e.g., "(React AND Node) OR Vue")
                    </label>
                    <input
                      type="text"
                      value={filters.booleanQuery}
                      onChange={(e) => setFilters({ ...filters, booleanQuery: e.target.value })}
                      placeholder="Enter Boolean query..."
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>
                )}

                {/* Experience Range */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Experience: {filters.minExperience} - {filters.maxExperience} years
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={filters.minExperience}
                      onChange={(e) => setFilters({ ...filters, minExperience: parseInt(e.target.value) })}
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="50"
                      value={filters.maxExperience}
                      onChange={(e) => setFilters({ ...filters, maxExperience: parseInt(e.target.value) })}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Salary Range */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Salary: ${filters.salaryMin.toLocaleString()} - ${filters.salaryMax.toLocaleString()}
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="500000"
                      step="10000"
                      value={filters.salaryMin}
                      onChange={(e) => setFilters({ ...filters, salaryMin: parseInt(e.target.value) })}
                      className="w-full"
                    />
                    <input
                      type="range"
                      min="0"
                      max="500000"
                      step="10000"
                      value={filters.salaryMax}
                      onChange={(e) => setFilters({ ...filters, salaryMax: parseInt(e.target.value) })}
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Skills */}
                {filterMetadata?.skills && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Mandatory Skills
                    </label>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {filterMetadata.skills.slice(0, 10).map(skill => (
                        <label key={skill} className="flex items-center">
                          <input
                            type="checkbox"
                            checked={filters.mandatorySkills.includes(skill)}
                            onChange={() => toggleSkill(skill, 'mandatory')}
                            className="h-4 w-4 text-cyan-600"
                          />
                          <span className="ml-2 text-sm text-slate-700">{skill}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {/* Work Mode */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Work Mode
                  </label>
                  <select
                    value={filters.workMode}
                    onChange={(e) => setFilters({ ...filters, workMode: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="">All</option>
                    <option value="remote">Remote</option>
                    <option value="onsite">On-site</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>

                {/* Notice Period */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Notice Period
                  </label>
                  <select
                    value={filters.noticePeriod}
                    onChange={(e) => setFilters({ ...filters, noticePeriod: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="">Any</option>
                    <option value="immediately">Immediately</option>
                    <option value="2 weeks">2 Weeks</option>
                    <option value="1 month">1 Month</option>
                    <option value="3 months">3 Months</option>
                  </select>
                </div>

                {/* Actively Looking */}
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.activelyLooking}
                    onChange={(e) => setFilters({ ...filters, activelyLooking: e.target.checked })}
                    className="h-4 w-4 text-cyan-600"
                  />
                  <label className="ml-2 text-sm text-slate-700">Actively Looking</label>
                </div>

                {/* Sorting */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Sort By
                  </label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="experience">Experience (High to Low)</option>
                    <option value="salary">Salary (High to Low)</option>
                    <option value="recent">Recently Active</option>
                  </select>
                </div>
              </div>

              {/* Saved Searches */}
              {savedSearches.length > 0 && (
                <div className="mt-6 pt-6 border-t border-slate-200">
                  <h3 className="text-sm font-bold text-slate-900 mb-3">Saved Searches</h3>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {savedSearches.map(search => (
                      <button
                        key={search._id}
                        onClick={() => loadSavedSearch(search)}
                        className="w-full text-left px-3 py-2 bg-cyan-50 hover:bg-cyan-100 rounded text-sm text-cyan-700 font-medium transition"
                      >
                        {search.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={handleSearch}
                  className="flex-1 bg-cyan-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-cyan-700 transition flex items-center justify-center gap-2"
                >
                  <FiSearch /> Search Candidates
                </button>
                <button
                  onClick={() => setShowSaveModal(true)}
                  className="flex-1 bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition"
                >
                  Save Search
                </button>
              </div>
            </div>

            {/* Help Section */}
            <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6">
              <h3 className="font-bold text-cyan-900 mb-3">💡 Search Tips</h3>
              <ul className="text-sm text-cyan-800 space-y-2">
                <li>• Use keywords to search skills, titles, or experience</li>
                <li>• Enable Boolean Search for advanced queries like "(React AND Node) OR Vue"</li>
                <li>• Combine multiple filters for precise results</li>
                <li>• Save searches you use frequently for quick access</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Save Search Modal */}
      {showSaveModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Save Search</h2>
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              placeholder="Enter search name..."
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 mb-4"
            />
            <div className="flex gap-4">
              <button
                onClick={handleSaveSearch}
                className="flex-1 bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-700 transition"
              >
                Save
              </button>
              <button
                onClick={() => {
                  setShowSaveModal(false);
                  setSearchName('');
                }}
                className="flex-1 bg-slate-300 text-slate-900 px-4 py-2 rounded-lg font-medium hover:bg-slate-400 transition"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
