// @ts-nocheck
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiBookmark, FiTrash2, FiSearch, FiMail } from 'react-icons/fi';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function SavedCandidates() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const headers = { headers: { Authorization: `Bearer ${token}` } };

  const [savedCandidates, setSavedCandidates] = useState([]);
  const [filteredCandidates, setFilteredCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkillFilter, setSelectedSkillFilter] = useState('');
  const [allSkills, setAllSkills] = useState([]);

  useEffect(() => {
    fetchSavedCandidates();
  }, []);

  useEffect(() => {
    filterCandidates();
  }, [searchTerm, selectedSkillFilter, savedCandidates]);

  const fetchSavedCandidates = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API}/api/search/saved-candidates`, headers);
      setSavedCandidates(res.data.candidates || []);

      // Extract all unique skills
      const skills = new Set();
      (res.data.candidates || []).forEach((candidate) => {
        (candidate.skills || []).forEach((skill) => skills.add(skill));
      });
      setAllSkills(Array.from(skills).sort());
    } catch (err) {
      console.error('Failed to load saved candidates', err);
    } finally {
      setLoading(false);
    }
  };

  const filterCandidates = () => {
    let filtered = savedCandidates;

    // Text search
    if (searchTerm) {
      filtered = filtered.filter(
        (candidate) =>
          candidate.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          candidate.currentJobTitle?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          candidate.currentCompany?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Skill filter
    if (selectedSkillFilter) {
      filtered = filtered.filter((candidate) =>
        candidate.skills?.includes(selectedSkillFilter)
      );
    }

    setFilteredCandidates(filtered);
  };

  const handleRemoveSaved = async (candidateId) => {
    try {
      await axios.post(`${API}/api/search/candidate/${candidateId}/save`, {}, headers);
      setSavedCandidates((prev) => prev.filter((c) => c._id !== candidateId));
      alert('Candidate removed from saved');
    } catch (err) {
      console.error('Failed to remove candidate', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mb-4"></div>
          <p className="text-slate-600">Loading saved candidates...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Saved Candidates</h1>
          <p className="text-slate-600">
            <FiBookmark className="inline mr-2" />
            {filteredCandidates.length} of {savedCandidates.length} candidates
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Search</label>
              <div className="relative">
                <FiSearch className="absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name, title, or company..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Filter by Skill</label>
              <select
                value={selectedSkillFilter}
                onChange={(e) => setSelectedSkillFilter(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="">All Skills</option>
                {allSkills.map((skill) => (
                  <option key={skill} value={skill}>
                    {skill}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Candidates List */}
        {filteredCandidates.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <FiBookmark className="w-16 h-16 text-slate-400 mx-auto mb-4" />
            <p className="text-slate-600 mb-4">
              {savedCandidates.length === 0
                ? 'No saved candidates yet'
                : 'No candidates match your filters'}
            </p>
            {savedCandidates.length === 0 && (
              <button
                onClick={() => navigate('/search-candidates')}
                className="text-cyan-600 hover:underline font-semibold"
              >
                Search and save candidates
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {filteredCandidates.map((candidate) => (
              <div key={candidate._id} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  {/* Candidate Info */}
                  <div className="md:col-span-2">
                    <button
                      onClick={() => navigate(`/recruiter/candidate/${candidate._id}`, { state: { from: '/recruiter/saved-candidates' } })}
                      className="text-xl font-bold text-slate-900 hover:text-cyan-600 transition text-left"
                    >
                      {candidate.name || 'Unknown'}
                    </button>
                    <p className="text-slate-600 font-semibold">{candidate.currentJobTitle || 'No Title'}</p>
                    <p className="text-sm text-slate-500">
                      {candidate.currentCompany || 'Company Unknown'} • {candidate.currentLocation || 'Location Unknown'}
                    </p>
                    <p className="text-sm text-slate-600 mt-2">
                      <span className="font-semibold">Experience:</span> {candidate.totalExperienceYears || 0} years
                    </p>
                  </div>

                  {/* Skills */}
                  <div className="md:col-span-1">
                    {candidate.skills && candidate.skills.length > 0 && (
                      <div>
                        <p className="text-xs font-semibold text-slate-600 mb-2">Top Skills</p>
                        <div className="space-y-1">
                          {candidate.skills.slice(0, 3).map((skill) => (
                            <span
                              key={skill}
                              className="inline-block bg-cyan-100 text-cyan-800 text-xs px-2 py-1 rounded mr-1 mb-1"
                            >
                              {skill}
                            </span>
                          ))}
                          {candidate.skills.length > 3 && (
                            <span className="text-xs text-slate-500">+{candidate.skills.length - 3} more</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => navigate(`/recruiter/candidate/${candidate._id}`, { state: { from: '/recruiter/saved-candidates' } })}
                      className="flex-1 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-semibold text-sm transition"
                    >
                      View Profile
                    </button>
                    <button
                      onClick={() => handleRemoveSaved(candidate._id)}
                      className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 font-semibold text-sm transition flex items-center gap-1"
                    >
                      <FiTrash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Additional Info */}
                {candidate.noticePeriod && (
                  <div className="mt-3 pt-3 border-t text-xs text-slate-600">
                    <span className="font-semibold">Available:</span> {candidate.noticePeriod}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SavedCandidates;
