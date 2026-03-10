import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FiSearch, FiX, FiChevronDown, FiFileText, FiMail, FiBookmark, FiExternalLink } from 'react-icons/fi';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function Candidates() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const headers = { headers: { Authorization: `Bearer ${token}` } };

  // Search state
  const [filters, setFilters] = useState({
    booleanSearch: '',
    name: '',
    minExperience: '',
    maxExperience: '',
    currentLocation: '',
    skills: [], // unified skills array
    skillType: 'mandatory', // toggle between 'mandatory' and 'optional'
    noticePeriod: '',
    workMode: '',
    minSalary: '',
    maxSalary: '',
    activeLastDays: '',
    page: 1,
    limit: 12,
    sortBy: 'relevance'
  });

  // UI state
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [total, setTotal] = useState(0);
  const [pages, setPages] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);
  const [meta, setMeta] = useState({});
  const [savedSearches, setSavedSearches] = useState([]);
  const [savedCandidateIds, setSavedCandidateIds] = useState([]);

  // Autocomplete state
  const [skillInput, setSkillInput] = useState('');
  const [skillSuggestions, setSkillSuggestions] = useState([]);
  const [showSkillSuggestions, setShowSkillSuggestions] = useState(false);
  const skillSuggestionsRef = useRef(null);

  useEffect(() => {
    fetchMeta();
    fetchSavedSearches();
    fetchSavedCandidates();
  }, []);

  const fetchMeta = async () => {
    try {
      const res = await axios.get(`${API}/api/search/search-filters`, headers);
      setMeta(res.data || {});
    } catch (err) {
      const e = err instanceof Error ? err : new Error(String(err));
      console.warn('Failed to load filter metadata', e.message);
    }
  };

  const fetchSavedSearches = async () => {
    try {
      const res = await axios.get(`${API}/api/search/saved-searches`, headers);
      setSavedSearches(res.data.searches || []);
    } catch (err) {
      const e = err instanceof Error ? err : new Error(String(err));
      console.warn('Failed to load saved searches', e.message);
    }
  };

  const fetchSavedCandidates = async () => {
    try {
      const res = await axios.get(`${API}/api/search/saved-candidates`, headers);
      const ids = res.data.candidates?.map((c) => c._id) || [];
      setSavedCandidateIds(ids);
    } catch (err) {
      const e = err instanceof Error ? err : new Error(String(err));
      console.warn('Failed to load saved candidates', e.message);
    }
  };

  const handleSaveCandidate = async (candidate) => {
    try {
      const candidateId = candidate._id || candidate;
      const res = await axios.post(`${API}/api/search/candidate/${candidateId}/save`, {}, headers);
      if (res.data.saved) {
        setSavedCandidateIds((prev) => [...prev, candidateId]);
        alert('Candidate saved');
      } else {
        setSavedCandidateIds((prev) => prev.filter((id) => id !== candidateId));
        alert('Candidate removed from saved');
      }
    } catch (err) {
      const e = err instanceof Error ? err : new Error(String(err));
      const msg = e.message;
      console.error('Failed to save candidate', msg);
      alert('Failed to save candidate');
    }
  };

  const fetchSkillSuggestions = async (query) => {
    if (!query || query.length < 1) {
      setSkillSuggestions([]);
      return;
    }
    try {
      const res = await axios.get(`${API}/api/search/skills-autocomplete?q=${encodeURIComponent(query)}`, headers);
      setSkillSuggestions(res.data.suggestions || []);
      setShowSkillSuggestions(true);
    } catch (err) {
      const e = err instanceof Error ? err : new Error(String(err));
      console.warn('Failed to load skill suggestions', e.message);
    }
  };

  const handleSkillInputChange = (e) => {
    const val = e.target.value;
    setSkillInput(val);
    fetchSkillSuggestions(val);
  };

  const addSkill = (skill) => {
    setFilters((prev) => {
      if (!prev.skills.includes(skill)) {
        return { ...prev, skills: [...prev.skills, skill] };
      }
      return prev;
    });
    setSkillInput('');
    setSkillSuggestions([]);
    setShowSkillSuggestions(false);
  };

  const removeSkill = (skill) => {
    setFilters((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill)
    }));
  };

  const normalizeFiltersForApi = (f) => {
    const out = { ...f };
    if (out.minExperience) out.minExperience = Number(out.minExperience);
    if (out.maxExperience) out.maxExperience = Number(out.maxExperience);
    if (out.minSalary) out.minSalary = Number(out.minSalary);
    if (out.maxSalary) out.maxSalary = Number(out.maxSalary);
    if (out.activeLastDays) out.lastUpdatedDays = Number(out.activeLastDays);
    delete out.activeLastDays;
    out.page = Number(out.page || 1);
    out.limit = Number(out.limit || 12);
    return out;
  };

  const handleSearch = async (overrides = {}) => {
    setLoading(true);
    setHasSearched(true);
    try {
      const body = normalizeFiltersForApi({ ...filters, ...overrides });
      const res = await axios.post(`${API}/api/search/advanced-search`, body, headers);
      setResults(res.data.candidates || []);
      setTotal(res.data.total || 0);
      setPages(res.data.pages || Math.ceil((res.data.total || 0) / body.limit));
    } catch (err) {
      const e = err instanceof Error ? err : new Error(String(err));
      const msg = e.message;
      console.error('Search error:', msg);
      alert('Search failed: ' + msg);
      setResults([]);
      setTotal(0);
      setPages(0);
    } finally {
      setLoading(false);
    }
  };

  const resetFilters = () => {
    setFilters((f) => ({
      ...f,
      booleanSearch: '',
      name: '',
      minExperience: '',
      maxExperience: '',
      currentLocation: '',
      skills: [],
      skillType: 'mandatory',
      noticePeriod: '',
      workMode: '',
      minSalary: '',
      maxSalary: '',
      activeLastDays: '',
      page: 1,
      sortBy: 'relevance'
    }));
    setResults([]);
    setHasSearched(false);
  };

  const handleSaveSearch = async () => {
    const name = prompt('Save this search as:');
    if (!name) return;
    try {
      const res = await axios.post(`${API}/api/search/save-search`, {
        searchName: name,
        searchFilters: filters
      }, headers);
      setSavedSearches(res.data.searches || []);
      alert('Search saved');
    } catch (err) {
      const e = err instanceof Error ? err : new Error(String(err));
      console.error('Failed to save search', e.message);
      alert('Failed to save search');
    }
  };

  const applySavedSearch = (s) => {
    setFilters((prev) => ({ ...prev, ...s.filters, page: 1 }));
    setTimeout(() => handleSearch({ page: 1 }), 100);
  };

  const isFiltersActive = () => {
    return filters.booleanSearch || filters.name || filters.minExperience || filters.maxExperience ||
      filters.currentLocation || filters.skills?.length > 0 ||
      filters.noticePeriod || filters.workMode || filters.minSalary || filters.maxSalary || filters.activeLastDays;
  };

  return (
    <div className="flex gap-6 h-full">
      {/* Sidebar Filters */}
      <aside className="w-96 bg-white border rounded-lg p-4 sticky top-4 h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-bold">Filters</h2>
          {isFiltersActive() && (
            <button onClick={resetFilters} className="text-xs text-red-600 hover:text-red-800">
              Reset All
            </button>
          )}
        </div>

        {/* Boolean Search */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Resume Boolean Search</label>
          <input
            type="text"
            placeholder='e.g., (Java AND "Spring") OR React'
            value={filters.booleanSearch}
            onChange={e => setFilters(prev => ({ ...prev, booleanSearch: e.target.value }))}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-cyan-500"
          />
          <p className="text-xs text-slate-500 mt-1">Searches resume content with AND/OR/NOT logic</p>
        </div>

        {/* Name */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Candidate Name</label>
          <input
            type="text"
            placeholder="Search by name"
            value={filters.name}
            onChange={e => setFilters(prev => ({ ...prev, name: e.target.value }))}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-cyan-500"
          />
        </div>

        {/* Experience */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Experience (Years)</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Min"
              min="0"
              value={filters.minExperience}
              onChange={e => setFilters(prev => ({ ...prev, minExperience: e.target.value }))}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <input
              type="number"
              placeholder="Max"
              min="0"
              value={filters.maxExperience}
              onChange={e => setFilters(prev => ({ ...prev, maxExperience: e.target.value }))}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
        </div>

        {/* Location */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Location</label>
          <input
            type="text"
            placeholder="e.g., New York, India"
            value={filters.currentLocation}
            onChange={e => setFilters(prev => ({ ...prev, currentLocation: e.target.value }))}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>

        {/* Skills Filter */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-semibold">Skills</label>
            <button
              onClick={() => setFilters((prev) => ({
                ...prev,
                skillType: prev.skillType === 'mandatory' ? 'optional' : 'mandatory'
              }))}
              className={`text-xs px-2 py-1 rounded ${
                filters.skillType === 'mandatory'
                  ? 'bg-cyan-100 text-cyan-800'
                  : 'bg-green-100 text-green-800'
              }`}
            >
              {filters.skillType === 'mandatory' ? 'Must Have' : 'Nice to Have'}
            </button>
          </div>
          <div className="relative mb-2">
            <input
              type="text"
              placeholder="Type skill name..."
              value={skillInput}
              onChange={handleSkillInputChange}
              onFocus={() => skillSuggestions.length > 0 && setShowSkillSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSkillSuggestions(false), 100)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
            {showSkillSuggestions && skillSuggestions.length > 0 && (
              <div ref={skillSuggestionsRef} className="absolute top-full left-0 right-0 bg-white border border-slate-300 rounded-lg shadow-lg z-10 mt-1 max-h-48 overflow-y-auto">
                {skillSuggestions.map((s) => (
                  <button
                    key={s}
                    onMouseDown={() => addSkill(s)}
                    className="w-full text-left px-3 py-2 hover:bg-slate-100 text-sm"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.skills.map((skill) => (
              <span
                key={skill}
                className={`px-3 py-1 rounded-full text-xs flex items-center gap-1 ${
                  filters.skillType === 'mandatory'
                    ? 'bg-cyan-100 text-cyan-800'
                    : 'bg-green-100 text-green-800'
                }`}
              >
                {skill}
                <button onClick={() => removeSkill(skill)} className="hover:opacity-70">
                  <FiX size={12} />
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Notice Period */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Notice Period</label>
          <select
            value={filters.noticePeriod}
            onChange={e => setFilters(prev => ({ ...prev, noticePeriod: e.target.value }))}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          >
            <option value="">Any</option>
            <option value="Immediate">Immediate Joiner</option>
            <option value="15 days">15 Days</option>
            <option value="30 days">30 Days</option>
            <option value="60 days">60 Days</option>
            <option value="90 days">90 Days</option>
          </select>
        </div>

        {/* Work Mode */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Work Mode</label>
          <select
            value={filters.workMode}
            onChange={e => setFilters(prev => ({ ...prev, workMode: e.target.value }))}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          >
            <option value="">Any</option>
            <option value="Remote">Remote</option>
            <option value="Hybrid">Hybrid</option>
            <option value="Onsite">Onsite</option>
            <option value="Flexible">Flexible</option>
          </select>
        </div>

        {/* Salary Range */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Expected Salary Range</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.minSalary}
              onChange={e => setFilters(prev => ({ ...prev, minSalary: e.target.value }))}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.maxSalary}
              onChange={e => setFilters(prev => ({ ...prev, maxSalary: e.target.value }))}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
            />
          </div>
        </div>

        {/* Active Timeline */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Profile Activity (Last X Days)</label>
          <select
            value={filters.activeLastDays}
            onChange={e => setFilters(prev => ({ ...prev, activeLastDays: e.target.value }))}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm"
          >
            <option value="">Any</option>
            <option value="1">Last 24 hours</option>
            <option value="7">Last 7 days</option>
            <option value="15">Last 15 days</option>
            <option value="30">Last 30 days</option>
          </select>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mb-4">
          <button
            onClick={() => handleSearch({ page: 1 })}
            className="flex-1 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-semibold text-sm"
          >
            <FiSearch className="inline mr-2" size={16} />
            Search
          </button>
          <button
            onClick={handleSaveSearch}
            className="px-4 py-2 border border-green-600 text-green-600 rounded-lg hover:bg-green-50 font-semibold text-sm"
          >
            Save
          </button>
        </div>

        {/* Saved Searches */}
        {savedSearches.length > 0 && (
          <div className="border-t pt-4">
            <h3 className="text-sm font-semibold mb-2">Saved Searches</h3>
            <div className="space-y-1">
              {savedSearches.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => applySavedSearch(s)}
                  className="w-full text-left px-3 py-2 text-sm text-cyan-600 hover:bg-cyan-50 rounded transition"
                >
                  {s.name || s.searchName}
                </button>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Talent Pool</h1>
            {hasSearched && (
              <p className="text-sm text-slate-600 mt-1">
                {total} candidates found {isFiltersActive() && '• Filters active'}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <label className="text-sm font-semibold">Sort by:</label>
            <select
              value={filters.sortBy}
              onChange={e => setFilters(prev => ({ ...prev, sortBy: e.target.value, page: 1 }))}
              className="px-3 py-2 border border-slate-300 rounded-lg text-sm"
            >
              <option value="relevance">Most Relevant</option>
              <option value="recent">Recently Updated</option>
              <option value="experience">Most Experience</option>
              <option value="salary">Salary</option>
            </select>
          </div>
        </div>

        {/* Results */}
        {!hasSearched && (
          <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-lg p-12 text-center">
            <FiSearch size={48} className="mx-auto text-slate-400 mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No Search Performed</h3>
            <p className="text-slate-600 mb-4">Use the filters on the left to search for candidates</p>
            <p className="text-sm text-slate-500">Try searching by skills, experience, location, or other criteria</p>
          </div>
        )}

        {hasSearched && loading && (
          <div className="flex items-center justify-center py-16">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mb-4"></div>
              <p className="text-slate-600">Searching candidates...</p>
            </div>
          </div>
        )}

        {hasSearched && !loading && results.length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-12 text-center">
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No Candidates Found</h3>
            <p className="text-slate-600">Try adjusting your filters or search criteria</p>
          </div>
        )}

        {hasSearched && !loading && results.length > 0 && (
          <>
            {/* Candidate Grid */}
            <div className="grid grid-cols-1 gap-4 mb-8">
              {results.map((candidate) => (
                <CandidateCard
                  key={candidate._id}
                  candidate={candidate}
                  navigate={navigate}
                  handleSaveCandidate={handleSaveCandidate}
                />
              ))}
            </div>

            {/* Pagination */}
            {pages > 1 && (
              <div className="flex items-center justify-between border-t pt-6">
                <p className="text-sm text-slate-600">
                  Page {filters.page} of {pages} • {total} total candidates
                </p>
                <div className="flex gap-2">
                  <button
                    disabled={filters.page <= 1}
                    onClick={() => {
                      const newPage = filters.page - 1;
                      setFilters((prev) => ({ ...prev, page: newPage }));
                      handleSearch({ page: newPage });
                    }}
                    className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    Previous
                  </button>
                  <button
                    disabled={filters.page >= pages}
                    onClick={() => {
                      const newPage = filters.page + 1;
                      setFilters((prev) => ({ ...prev, page: newPage }));
                      handleSearch({ page: newPage });
                    }}
                    className="px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

// Candidate Result Card Component
function CandidateCard({ candidate, navigate, handleSaveCandidate }) {
  const getAvailabilityText = (noticePeriod) => {
    if (!noticePeriod) return 'Notice period not specified';
    if (noticePeriod === 'Immediate') return '✓ Available immediately';
    if (noticePeriod === '15 days') return 'Available in 15 days';
    if (noticePeriod === '30 days') return 'Available in 30 days';
    if (noticePeriod === '60 days') return 'Available in 60 days';
    if (noticePeriod === '90 days') return 'Available in 90 days';
    return `Notice: ${noticePeriod}`;
  };

  const getAvailabilityColor = (noticePeriod) => {
    if (!noticePeriod || noticePeriod === 'Immediate') return 'bg-green-50 border-green-200 text-green-800';
    if (noticePeriod === '15 days' || noticePeriod === '30 days') return 'bg-cyan-50 border-cyan-200 text-cyan-800';
    return 'bg-slate-50 border-slate-200 text-slate-800';
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-slate-900">{candidate.name || 'Unknown'}</h3>
          <p className="text-sm text-slate-700 font-semibold">
            {candidate.currentJobTitle || candidate.title || 'No Title'}
          </p>
          <p className="text-sm text-slate-600 mt-1">
            {candidate.currentCompany || 'Company Unknown'} • {candidate.currentLocation || 'Location Unknown'}
          </p>
        </div>
        <div className="text-right">
          {candidate.linkedinProfile && (
            <a
              href={candidate.linkedinProfile}
              target="_blank"
              rel="noreferrer"
              className="text-cyan-600 hover:text-cyan-800 text-xs font-semibold block mb-1"
            >
              LinkedIn
            </a>
          )}
          {candidate.githubProfile && (
            <a
              href={candidate.githubProfile}
              target="_blank"
              rel="noreferrer"
              className="text-slate-600 hover:text-slate-800 text-xs font-semibold block"
            >
              GitHub
            </a>
          )}
        </div>
      </div>

      {/* Experience and Skills */}
      <div className="mb-3 flex gap-3 text-sm flex-wrap">
        <span className="text-slate-700">
          <span className="font-semibold">{candidate.totalExperienceYears || 0}</span> yrs exp
        </span>
        {candidate.programmingLanguages && candidate.programmingLanguages.length > 0 && (
          <span className="text-slate-700">
            <span className="font-semibold">Tech:</span> {candidate.programmingLanguages.slice(0, 2).join(', ')}
          </span>
        )}
        {candidate.noticePeriod && (
          <span
            className={`px-2 py-0.5 rounded text-xs font-semibold border ${getAvailabilityColor(candidate.noticePeriod)}`}
          >
            ⏱ {getAvailabilityText(candidate.noticePeriod)}
          </span>
        )}
      </div>

      {/* Skills Tags */}
      {candidate.skills && candidate.skills.length > 0 && (
        <div className="mb-3 flex flex-wrap gap-1">
          {candidate.skills.slice(0, 5).map((skill) => (
            <span key={skill} className="bg-cyan-50 text-cyan-700 text-xs px-2 py-1 rounded">
              {skill}
            </span>
          ))}
          {candidate.skills.length > 5 && (
            <span className="text-slate-500 text-xs px-2 py-1">+{candidate.skills.length - 5} more</span>
          )}
        </div>
      )}

      {/* Last Updated */}
      <p className="text-xs text-slate-500 mb-4">
        Profile updated: {candidate.profileLastUpdated
          ? new Date(candidate.profileLastUpdated).toLocaleDateString()
          : 'N/A'}
      </p>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => navigate(`/recruiter/candidate/${candidate._id}`, { state: { from: '/recruiter/candidates' } })}
          className="flex-1 px-3 py-2 border border-cyan-600 text-cyan-600 rounded-lg hover:bg-cyan-50 font-semibold text-sm transition"
        >
          <FiFileText className="inline mr-1" size={14} />
          View Profile
        </button>
        <button
          onClick={() => handleSaveCandidate(candidate)}
          className="flex-1 px-3 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-semibold text-sm transition"
        >
          <FiBookmark className="inline mr-1" size={14} />
          Save
        </button>
      </div>
    </div>
  );
}

export default Candidates;
