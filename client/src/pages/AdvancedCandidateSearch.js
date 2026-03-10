import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiSearch, FiFilter, FiX, FiDownload, FiChevronDown } from 'react-icons/fi';

function AdvancedCandidateSearch() {
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const [filters, setFilters] = useState({
    // Basic
    keyword: '',
    booleanSearch: '',
    name: '',
    minExperience: '',
    maxExperience: '',
    currentCompany: '',
    industry: '',

    // Location
    currentLocation: '',
    preferredLocation: '',
    willingToRelocate: false,

    // Skills
    mandatorySkills: [],
    optionalSkills: [],
    programmingLanguages: [],
    frameworks: [],
    tools: [],
    minSkillYears: '',

    // Education
    degree: '',
    specialization: '',
    university: '',
    certifications: [],

    // Salary
    minSalary: '',
    maxSalary: '',
    salaryNegotiable: true,

    // Availability
    noticePeriod: '',
    immediateJoiner: false,
    activeLooking: false,
    openToOpportunities: true,

    // Work Preferences
    workMode: '',
    preferredShift: '',

    // Activity
    recentlyActive: false,
    minProfileCompleteness: '',
    lastUpdatedDays: '',

    // Pagination & Sorting
    page: 1,
    limit: 20,
    sortBy: 'relevance',
    sortOrder: -1
  });

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filterMetadata, setFilterMetadata] = useState({});
  const [activeTab, setActiveTab] = useState('basic');
  const [showFilters, setShowFilters] = useState(true);
  const [savedSearches, setSavedSearches] = useState([]);
  const [searchName, setSearchName] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  // Load filter metadata and saved searches
  useEffect(() => {
    if (!token) return;

    axios.get('http://localhost:5000/api/search/search-filters', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setFilterMetadata(res.data))
    .catch(err => console.error('Error loading filters:', err));

    axios.get('http://localhost:5000/api/search/saved-searches', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setSavedSearches(res.data.searches || []))
    .catch(err => console.error('Error loading saved searches:', err));
  }, [token]);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleArrayFilterChange = (name, value) => {
    setFilters(prev => {
      const array = prev[name];
      if (array.includes(value)) {
        return { ...prev, [name]: array.filter(v => v !== value) };
      } else {
        return { ...prev, [name]: [...array, value] };
      }
    });
  };

  const performSearch = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:5000/api/search/advanced-search', filters, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResults(response.data);
      setHasSearched(true);
    } catch (err) {
      console.error('Search error:', err.response?.data || err.message);
      alert('Search failed');
    } finally {
      setLoading(false);
    }
  };

  const resetFilters = () => {
    setFilters({
      keyword: '', booleanSearch: '', name: '', minExperience: '', maxExperience: '',
      currentCompany: '', industry: '', currentLocation: '', preferredLocation: '',
      willingToRelocate: false, mandatorySkills: [], optionalSkills: [],
      programmingLanguages: [], frameworks: [], tools: [], minSkillYears: '',
      degree: '', specialization: '', university: '', certifications: [],
      minSalary: '', maxSalary: '', salaryNegotiable: true,
      noticePeriod: '', immediateJoiner: false, activeLooking: false,
      openToOpportunities: true, workMode: '', preferredShift: '',
      recentlyActive: false, minProfileCompleteness: '', lastUpdatedDays: '',
      page: 1, limit: 20, sortBy: 'relevance'
    });
    setResults([]);
    setHasSearched(false);
  };

  const saveSearch = async () => {
    if (!searchName.trim()) {
      alert('Enter a name for this search');
      return;
    }
    if (!token) return;

    try {
      await axios.post('http://localhost:5000/api/search/save-search',
        { searchName, searchFilters: filters },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Search saved successfully');
      setSearchName('');
    } catch (err) {
      console.error('Error saving search:', err);
      alert('Failed to save search');
    }
  };

  const loadSavedSearch = (search) => {
    setFilters({ ...search.filters });
    performSearch();
  };

  const renderFilterPanel = () => {
    return (
      <div className="bg-white rounded shadow p-6 space-y-6">
        {/* Basic Filters */}
        {activeTab === 'basic' && (
          <div className="space-y-4">
            <div>
              <label className="block font-semibold mb-2">Keyword Search</label>
              <input type="text" value={filters.keyword} onChange={e => handleFilterChange('keyword', e.target.value)} placeholder="Search by name/title" className="w-full px-3 py-2 border rounded" />
            </div>
            <div>
              <label className="block font-semibold mb-2">Boolean Resume Search</label>
              <input type="text" value={filters.booleanSearch} onChange={e => handleFilterChange('booleanSearch', e.target.value)} placeholder="e.g. (Java AND Spring) OR React" className="w-full px-3 py-2 border rounded text-xs" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input type="number" value={filters.minExperience} onChange={e => handleFilterChange('minExperience', e.target.value)} placeholder="Min Years" className="px-3 py-2 border rounded" />
              <input type="number" value={filters.maxExperience} onChange={e => handleFilterChange('maxExperience', e.target.value)} placeholder="Max Years" className="px-3 py-2 border rounded" />
            </div>
            <input type="text" value={filters.currentCompany} onChange={e => handleFilterChange('currentCompany', e.target.value)} placeholder="Current Company" className="w-full px-3 py-2 border rounded" />
            <select value={filters.industry} onChange={e => handleFilterChange('industry', e.target.value)} className="w-full px-3 py-2 border rounded">
              <option value="">Select Industry</option>
              {filterMetadata.industries?.map(ind => <option key={ind} value={ind}>{ind}</option>)}
            </select>
          </div>
        )}

        {/* Skills Filters */}
        {activeTab === 'skills' && (
          <div className="space-y-4">
            <div>
              <label className="block font-semibold mb-2">Mandatory Skills</label>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {filterMetadata.skills?.map(skill => (
                  <label key={skill} className="flex items-center">
                    <input type="checkbox" checked={filters.mandatorySkills.includes(skill)} onChange={() => handleArrayFilterChange('mandatorySkills', skill)} className="mr-2" />
                    {skill}
                  </label>
                ))}
              </div>
            </div>
            <div>
              <label className="block font-semibold mb-2">Programming Languages</label>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {filterMetadata.programmingLanguages?.map(lang => (
                  <label key={lang} className="flex items-center">
                    <input type="checkbox" checked={filters.programmingLanguages.includes(lang)} onChange={() => handleArrayFilterChange('programmingLanguages', lang)} className="mr-2" />
                    {lang}
                  </label>
                ))}
              </div>
            </div>
            <input type="number" value={filters.minSkillYears} onChange={e => handleFilterChange('minSkillYears', e.target.value)} placeholder="Min Skill Years" className="w-full px-3 py-2 border rounded" />
          </div>
        )}

        {/* Education Filters */}
        {activeTab === 'education' && (
          <div className="space-y-4">
            <select value={filters.degree} onChange={e => handleFilterChange('degree', e.target.value)} className="w-full px-3 py-2 border rounded">
              <option value="">Select Degree</option>
              {filterMetadata.degrees?.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <input type="text" value={filters.specialization} onChange={e => handleFilterChange('specialization', e.target.value)} placeholder="Specialization" className="w-full px-3 py-2 border rounded" />
            <input type="text" value={filters.university} onChange={e => handleFilterChange('university', e.target.value)} placeholder="University" className="w-full px-3 py-2 border rounded" />
          </div>
        )}

        {/* Salary & Availability */}
        {activeTab === 'availability' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <input type="number" value={filters.minSalary} onChange={e => handleFilterChange('minSalary', e.target.value)} placeholder="Min Salary" className="px-3 py-2 border rounded" />
              <input type="number" value={filters.maxSalary} onChange={e => handleFilterChange('maxSalary', e.target.value)} placeholder="Max Salary" className="px-3 py-2 border rounded" />
            </div>
            <select value={filters.noticePeriod} onChange={e => handleFilterChange('noticePeriod', e.target.value)} className="w-full px-3 py-2 border rounded">
              <option value="">Notice Period</option>
              {filterMetadata.noticePeriods?.map(np => <option key={np} value={np}>{np}</option>)}
            </select>
            <label className="flex items-center">
              <input type="checkbox" checked={filters.immediateJoiner} onChange={e => handleFilterChange('immediateJoiner', e.target.checked)} className="mr-2" />
              Immediate Joiner
            </label>
            <label className="flex items-center">
              <input type="checkbox" checked={filters.activeLooking} onChange={e => handleFilterChange('activeLooking', e.target.checked)} className="mr-2" />
              Actively Looking
            </label>
          </div>
        )}

        {/* Work Preferences */}
        {activeTab === 'preferences' && (
          <div className="space-y-4">
            <select value={filters.workMode} onChange={e => handleFilterChange('workMode', e.target.value)} className="w-full px-3 py-2 border rounded">
              <option value="">Work Mode</option>
              {filterMetadata.workModes?.map(wm => <option key={wm} value={wm}>{wm}</option>)}
            </select>
            <select value={filters.preferredShift} onChange={e => handleFilterChange('preferredShift', e.target.value)} className="w-full px-3 py-2 border rounded">
              <option value="">Preferred Shift</option>
              {filterMetadata.shifts?.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <label className="flex items-center">
              <input type="checkbox" checked={filters.willingToRelocate} onChange={e => handleFilterChange('willingToRelocate', e.target.checked)} className="mr-2" />
              Willing to Relocate
            </label>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-6">Advanced Candidate Search</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          {showFilters && (
            <div className="lg:col-span-1">
              <div className="sticky top-6 space-y-4">
                <div className="flex gap-2 flex-wrap mb-4">
                  {['basic', 'skills', 'education', 'availability', 'preferences'].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} className={`px-3 py-2 rounded text-sm font-medium ${activeTab === tab ? 'bg-cyan-500 text-white' : 'bg-slate-200 text-slate-700'}`}>
                      {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    </button>
                  ))}
                </div>
                {renderFilterPanel()}
                <div className="space-y-2">
                  <button onClick={performSearch} disabled={loading} className="w-full bg-cyan-500 text-white py-2 rounded hover:bg-cyan-600 disabled:opacity-50">
                    {loading ? 'Searching...' : 'Search'}
                  </button>
                  <button onClick={resetFilters} className="w-full bg-slate-300 text-slate-700 py-2 rounded hover:bg-slate-400">
                    Reset Filters
                  </button>
                </div>

                {/* Saved Searches */}
                {savedSearches.length > 0 && (
                  <div className="bg-cyan-50 p-4 rounded border border-cyan-200">
                    <p className="font-semibold mb-2">Saved Searches ({savedSearches.length})</p>
                    <div className="space-y-2">
                      {savedSearches.map((search, i) => (
                        <button key={i} onClick={() => loadSavedSearch(search)} className="block w-full text-left px-3 py-2 bg-white rounded border hover:bg-cyan-100 text-sm">
                          {search.name}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Save Current Search */}
                <div className="border-t pt-4">
                  <input type="text" value={searchName} onChange={e => setSearchName(e.target.value)} placeholder="Save search as..." className="w-full px-3 py-2 border rounded text-sm mb-2" />
                  <button onClick={saveSearch} className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 text-sm">
                    Save Search
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Results Section */}
          <div className={showFilters ? 'lg:col-span-3' : 'lg:col-span-4'}>
            <div className="flex justify-between items-center mb-4">
              <button onClick={() => setShowFilters(!showFilters)} className="flex items-center gap-2 px-4 py-2 bg-slate-200 rounded hover:bg-slate-300">
                <FiFilter /> {showFilters ? 'Hide' : 'Show'} Filters
              </button>
              {hasSearched && <p className="text-slate-600">Found {results.total} candidates</p>}
            </div>

            {hasSearched ? (
              <>
                {results.candidates && results.candidates.length > 0 ? (
                  <div className="space-y-4">
                    {results.candidates.map(candidate => (
                      <div key={candidate._id} className="bg-white p-6 rounded shadow hover:shadow-lg transition">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-bold">{candidate.name}</h3>
                            <p className="text-slate-600">{candidate.currentJobTitle || candidate.title || 'Not specified'}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold">{candidate.totalExperienceYears} yrs exp</p>
                            <p className="text-sm text-slate-600">{candidate.currentCompany || 'N/A'}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm my-3 border-y py-3">
                          <div>
                            <p className="text-slate-600">Location</p>
                            <p className="font-medium">{candidate.currentLocation || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-slate-600">Salary</p>
                            <p className="font-medium">${candidate.expectedSalary || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-slate-600">Notice Period</p>
                            <p className="font-medium">{candidate.noticePeriod || 'N/A'}</p>
                          </div>
                          <div>
                            <p className="text-slate-600">Profile</p>
                            <p className="font-medium">{candidate.profileCompleteness || 0}%</p>
                          </div>
                        </div>

                        {candidate.skills && candidate.skills.length > 0 && (
                          <div className="mb-3">
                            <p className="text-sm text-slate-600 mb-1">Skills:</p>
                            <div className="flex flex-wrap gap-2">
                              {candidate.skills.slice(0, 5).map(skill => (
                                <span key={skill} className="bg-cyan-100 text-cyan-700 px-2 py-1 rounded text-xs">
                                  {skill}
                                </span>
                              ))}
                              {candidate.skills.length > 5 && <span className="text-xs text-slate-600">+{candidate.skills.length - 5} more</span>}
                            </div>
                          </div>
                        )}

                        <div className="flex gap-2 text-xs">
                          {candidate.linkedinProfile && (
                            <a href={candidate.linkedinProfile} target="_blank" rel="noopener noreferrer" className="text-cyan-500 hover:underline">
                              LinkedIn
                            </a>
                          )}
                          {candidate.githubProfile && (
                            <a href={candidate.githubProfile} target="_blank" rel="noopener noreferrer" className="text-cyan-500 hover:underline">
                              GitHub
                            </a>
                          )}
                          {candidate.portfolioWebsite && (
                            <a href={candidate.portfolioWebsite} target="_blank" rel="noopener noreferrer" className="text-cyan-500 hover:underline">
                              Portfolio
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white p-12 rounded text-center text-slate-600">
                    <FiSearch className="mx-auto mb-4 text-4xl" />
                    <p>No candidates found matching your filters.</p>
                  </div>
                )}

                {/* Pagination */}
                {results.pages > 1 && (
                  <div className="mt-6 flex justify-center gap-2">
                    <button disabled={filters.page === 1} onClick={() => { setFilters(prev => ({ ...prev, page: prev.page - 1 })); performSearch(); }} className="px-4 py-2 border rounded disabled:opacity-50">
                      Previous
                    </button>
                    <span className="px-4 py-2">{filters.page} / {results.pages}</span>
                    <button disabled={filters.page === results.pages} onClick={() => { setFilters(prev => ({ ...prev, page: prev.page + 1 })); performSearch(); }} className="px-4 py-2 border rounded disabled:opacity-50">
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-white p-12 rounded text-center text-slate-600">
                <FiSearch className="mx-auto mb-4 text-4xl opacity-20" />
                <p>Use the filters to search for candidates</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdvancedCandidateSearch;
