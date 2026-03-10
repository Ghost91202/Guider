import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

// simple in-memory cache to avoid refetching same profile repeatedly
const candidateCache = new Map();
import { FiArrowLeft, FiMail, FiPhone, FiMapPin, FiLinkedin, FiGithub, FiBookmark, FiMessageSquare, FiCalendar, FiEdit3 } from 'react-icons/fi';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function CandidateDetail() {
  const { candidateId } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const headers = { headers: { Authorization: `Bearer ${token}` } };
  const location = useLocation();

  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [jobs, setJobs] = useState([]);
  const [selectedJobForInvite, setSelectedJobForInvite] = useState('');
  const [inviteMessage, setInviteMessage] = useState('');

  const [resumes, setResumes] = useState([]);
  const [notesModalOpen, setNotesModalOpen] = useState(false);
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    // if we already fetched this candidate before, reuse it
    if (candidateCache.has(candidateId)) {
      setCandidate(candidateCache.get(candidateId));
      setLoading(false);
    } else {
      fetchCandidate();
    }
    fetchJobs();
    recordProfileView();
    fetchResumes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [candidateId]);

  const recordProfileView = async () => {
    try {
      await axios.post(`${API}/api/candidate-dashboard/profile-views/record`, {
        candidateId,
        profileSection: 'general',
        viewDuration: 0  // Will be updated when user leaves
      }, headers);
    } catch (err) {
      console.warn('Failed to record profile view', err.message);
    }
  };

  const handleBack = () => {
    if (location.state && location.state.from) {
      navigate(location.state.from);
    } else {
      // default to candidates tab
      navigate('/recruiter?tab=candidates');
    }
  };

  const fetchCandidate = async () => {
    try {
      setLoading(true);
      const endpointUrl = `${API}/api/search/candidate/${candidateId}`;
      console.log('Fetching candidate from:', endpointUrl);
      const res = await axios.get(endpointUrl, headers);
      setCandidate(res.data);
      candidateCache.set(candidateId, res.data);
    } catch (err) {
      console.error('Failed to load candidate:', {
        candidateId,
        endpoint: `${API}/api/search/candidate/${candidateId}`,
        status: err.response?.status,
        statusText: err.response?.statusText,
        message: err.response?.data?.message || err.message
      });
      alert(`Failed to load candidate profile: ${err.response?.data?.message || 'Not found'}`);
      handleBack();
    } finally {
      setLoading(false);
    }
  };

  const fetchResumes = async () => {
    try {
      const res = await axios.get(`${API}/api/candidate-dashboard/resumes?candidateId=${candidateId}`, headers);
      setResumes(res.data || []);
    } catch (err) {
      console.warn('Failed to load resumes', err.message);
    }
  };

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${API}/api/ats/recruiter/jobs?limit=100`, headers);
      setJobs(res.data.jobs || []);
    } catch (err) {
      console.warn('Failed to load jobs', err.message);
    }
  };

  const handleSave = async () => {
    try {
      const res = await axios.post(`${API}/api/search/candidate/${candidateId}/save`, {}, headers);
      setIsSaved(res.data.saved);
      alert(res.data.saved ? 'Candidate saved' : 'Candidate removed from saved');
    } catch (err) {
      console.error('Failed to toggle save', err);
      alert('Failed to save candidate');
    }
  };

  const handleInvite = async () => {
    if (!selectedJobForInvite) {
      alert('Please select a job');
      return;
    }
    try {
      await axios.post(`${API}/api/search/candidate/${candidateId}/invite`, {
        jobId: selectedJobForInvite,
        message: inviteMessage
      }, headers);
      alert('Invite sent successfully!');
      setShowInviteModal(false);
      setInviteMessage('');
      setSelectedJobForInvite('');
    } catch (err) {
      console.error('Failed to send invite', err);
      alert('Failed to send invite');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mb-4"></div>
          <p className="text-slate-600">Loading candidate profile...</p>
        </div>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="text-center py-16">
        <p className="text-slate-600 mb-4">Candidate not found</p>
        <button onClick={handleBack} className="text-cyan-600 hover:underline">
          Back to Candidates
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={handleBack}
          className="flex items-center text-cyan-600 hover:text-cyan-800 mb-6 font-semibold"
        >
          <FiArrowLeft className="mr-2" /> Back to Candidates
        </button>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Basic Info */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow-lg p-8">
            {/* Header Section */}
            <div className="mb-8 pb-8 border-b">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-slate-900 mb-2">{candidate.name || 'Unknown'}</h1>
                  <p className="text-2xl text-slate-700 mb-2">{candidate.currentJobTitle || 'No Title'}</p>
                  <p className="text-lg text-slate-600">{candidate.currentCompany || 'Company Unknown'}</p>
                </div>
                <div className="text-right">
                  {candidate.profileImageUrl && (
                    <img
                      src={candidate.profileImageUrl}
                      alt="Profile"
                      className="w-24 h-24 rounded-lg mb-4"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mb-8 pb-8 border-b">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Information</h2>
              <div className="space-y-3">
                {candidate.email && (
                  <div className="flex items-center text-slate-700">
                    <FiMail className="w-5 h-5 text-slate-500 mr-3" />
                    <a href={`mailto:${candidate.email}`} className="hover:text-cyan-600">
                      {candidate.email}
                    </a>
                  </div>
                )}
                {candidate.phone && (
                  <div className="flex items-center text-slate-700">
                    <FiPhone className="w-5 h-5 text-slate-500 mr-3" />
                    <a href={`tel:${candidate.phone}`} className="hover:text-cyan-600">
                      {candidate.phone}
                    </a>
                  </div>
                )}
                {candidate.currentLocation && (
                  <div className="flex items-center text-slate-700">
                    <FiMapPin className="w-5 h-5 text-slate-500 mr-3" />
                    {candidate.currentLocation}
                  </div>
                )}
                {candidate.linkedinProfile && (
                  <div className="flex items-center text-slate-700">
                    <FiLinkedin className="w-5 h-5 text-slate-500 mr-3" />
                    <a href={candidate.linkedinProfile} target="_blank" rel="noreferrer" className="hover:text-cyan-600">
                      LinkedIn Profile
                    </a>
                  </div>
                )}
                {candidate.githubProfile && (
                  <div className="flex items-center text-slate-700">
                    <FiGithub className="w-5 h-5 text-slate-500 mr-3" />
                    <a href={candidate.githubProfile} target="_blank" rel="noreferrer" className="hover:text-cyan-600">
                      GitHub Profile
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Professional Summary */}
            {candidate.bio && (
              <div className="mb-8 pb-8 border-b">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Professional Summary</h2>
                <p className="text-slate-700 leading-relaxed">{candidate.bio}</p>
              </div>
            )}

            {/* Experience */}
            <div className="mb-8 pb-8 border-b">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Experience</h2>
              <div className="space-y-6">
                <div className="border-l-4 border-cyan-600 pl-4">
                  <p className="text-lg font-bold text-slate-900">{candidate.totalExperienceYears || 0} Years Total Experience</p>
                  {candidate.workHistory && candidate.workHistory.length > 0 ? (
                    <div className="mt-4 space-y-4">
                      {candidate.workHistory.map((job, idx) => (
                        <div key={idx} className="bg-slate-50 p-4 rounded">
                          <p className="font-semibold text-slate-800">{job.position || 'Position'}</p>
                          <p className="text-slate-600">{job.company || 'Company'}</p>
                          <p className="text-sm text-slate-500 mt-1">
                            {job.startDate && job.endDate
                              ? `${job.startDate} - ${job.endDate}`
                              : 'Duration not specified'}
                          </p>
                          {job.description && <p className="text-slate-700 mt-2 text-sm">{job.description}</p>}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-slate-600 mt-2">No work history available</p>
                  )}
                </div>
              </div>
            </div>

            {/* Skills */}
            {candidate.skills && candidate.skills.length > 0 && (
              <div className="mb-8 pb-8 border-b">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Skills</h2>
                <div className="flex flex-wrap gap-2">
                  {candidate.skills.map((skill, idx) => {
                    const skillName = typeof skill === 'object' ? (skill.name || skill._id || 'Unknown') : skill;
                    return (
                      <span key={idx} className="bg-cyan-100 text-cyan-800 px-4 py-2 rounded-full text-sm font-semibold">
                        {skillName}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Education */}
            {candidate.education && candidate.education.length > 0 && (
              <div className="mb-8 pb-8 border-b">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Education</h2>
                <div className="space-y-4">
                  {candidate.education.map((edu, idx) => (
                    <div key={idx} className="bg-slate-50 p-4 rounded">
                      <p className="font-semibold text-slate-800">{edu.degree || 'Degree'}</p>
                      <p className="text-slate-600">{edu.university || 'University'}</p>
                      {edu.specialization && (
                        <p className="text-slate-600 text-sm">Specialization: {edu.specialization}</p>
                      )}
                      {edu.graduationYear && (
                        <p className="text-slate-500 text-sm mt-1">Graduated: {edu.graduationYear}</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {candidate.certifications && candidate.certifications.length > 0 && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Certifications</h2>
                <div className="space-y-2">
                  {candidate.certifications.map((cert, idx) => {
                    const certName = typeof cert === 'object' ? (cert.name || cert._id || 'Unknown') : cert;
                    return (
                      <div key={idx} className="flex items-center text-slate-700">
                        <span className="inline-block w-2 h-2 bg-cyan-600 rounded-full mr-3"></span>
                        {certName}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Actions */}
        <div>
          <div className="bg-white rounded-lg shadow-lg p-6 sticky top-6">
            {/* Resumes Section */}
            {resumes.length > 0 && (
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Resumes</h3>
                {resumes.map((r) => (
                  <div key={r._id} className="mb-3 border-b pb-2">
                    <p className="font-semibold text-slate-800">{r.fileName}</p>
                    <div className="flex gap-2 mt-1">
                      <a
                        href={r.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-cyan-600 hover:underline text-sm"
                      >
                        View
                      </a>
                      <a
                        href={r.fileUrl}
                        download
                        className="text-cyan-600 hover:underline text-sm"
                      >
                        Download
                      </a>
                    </div>
                    {r.parsedSkills && r.parsedSkills.length > 0 && (
                      <p className="text-xs text-slate-600 mt-1">
                        Keywords: {r.parsedSkills.join(', ')}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}

            <h3 className="text-lg font-bold text-slate-900 mb-4">Actions</h3>
            <div className="space-y-3">
              <button
                onClick={handleSave}
                className={`w-full px-4 py-3 rounded-lg font-semibold flex items-center justify-center gap-2 transition ${
                  isSaved
                    ? 'bg-yellow-100 text-yellow-800 border border-yellow-300'
                    : 'bg-slate-100 text-slate-800 border border-slate-300 hover:bg-slate-200'
                }`}
              >
                <FiBookmark /> {isSaved ? 'Saved' : 'Save Candidate'}
              </button>
              <button
                onClick={() => setShowInviteModal(true)}
                className="w-full px-4 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
              >
                <FiMessageSquare /> Send Invite
              </button>
              <button
                onClick={() => navigate('/recruiter?tab=interviews', { state: { candidateId } })}
                className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition flex items-center justify-center gap-2"
              >
                <FiCalendar /> Schedule Interview
              </button>
              {candidate.email && (
                <button
                  onClick={() => (window.location.href = `mailto:${candidate.email}`)}
                  className="w-full px-4 py-3 bg-cyan-500 text-white rounded-lg font-semibold hover:bg-cyan-600 transition flex items-center justify-center gap-2"
                >
                  <FiMail /> Contact Candidate
                </button>
              )}
              <button
                onClick={() => setNotesModalOpen(true)}
                className="w-full px-4 py-3 bg-slate-200 text-slate-800 rounded-lg font-semibold hover:bg-slate-300 transition flex items-center justify-center gap-2"
              >
                <FiEdit3 /> Add Note
              </button>
            </div>

            {/* More Info Card */}
            <div className="mt-6 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-sm font-semibold text-slate-700 mb-3">Availability</p>
              <div className="space-y-2 text-sm text-slate-700">
                {candidate.noticePeriod && (
                  <p>
                    <span className="font-semibold">Notice Period:</span> {candidate.noticePeriod}
                  </p>
                )}
                {candidate.activeLooking !== undefined && (
                  <p>
                    <span className="font-semibold">Active Looking:</span>{' '}
                    {candidate.activeLooking ? '✓ Yes' : '✗ No'}
                  </p>
                )}
                {candidate.currentLocation && (
                  <p>
                    <span className="font-semibold">Current Location:</span> {candidate.currentLocation}
                  </p>
                )}
                {candidate.preferredLocations && candidate.preferredLocations.length > 0 && (
                  <p>
                    <span className="font-semibold">Preferred Locations:</span>{' '}
                    {candidate.preferredLocations.join(', ')}
                  </p>
                )}
              </div>
            </div>

            {/* Profile Stats */}
            <div className="mt-6 p-4 bg-cyan-50 rounded-lg border border-cyan-200">
              <p className="text-sm font-semibold text-cyan-800 mb-3">Profile Info</p>
              <div className="space-y-2 text-sm text-cyan-700">
                <p>
                  <span className="font-semibold">Last Updated:</span>{' '}
                  {candidate.profileLastUpdated
                    ? new Date(candidate.profileLastUpdated).toLocaleDateString()
                    : 'N/A'}
                </p>
                <p>
                  <span className="font-semibold">Expected Salary:</span> {candidate.expectedSalary || 'Not specified'}
                </p>
                {candidate.workMode && (
                  <p>
                    <span className="font-semibold">Work Mode:</span> {candidate.workMode}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Notes Modal */}
      {notesModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Add Note</h2>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              placeholder="Enter your private note about the candidate..."
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm h-32 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <div className="flex gap-2 pt-4">
              <button
                onClick={() => setNotesModalOpen(false)}
                className="flex-1 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 font-semibold text-sm"
              >
                Cancel
              </button>
              <button
                onClick={async () => {
                  try {
                    const token = localStorage.getItem('token');
                    // create shortlist entry if necessary
                    const res1 = await axios.post(
                      `${API}/api/recruiter/shortlist`,
                      { candidateId },
                      headers
                    );
                    const shortlistId = res1.data.shortlist?._id || res1.data.shortlistId || res1.data._id;
                    if (shortlistId) {
                      await axios.post(
                        `${API}/api/recruiter/shortlist/${shortlistId}/notes`,
                        { note: noteText },
                        headers
                      );
                    }
                    alert('Note added');
                    setNoteText('');
                    setNotesModalOpen(false);
                  } catch (err) {
                    console.error('Failed to add note', err);
                    alert('Failed to add note');
                  }
                }}
                className="flex-1 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-semibold text-sm"
              >
                Save Note
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Send Invite</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Select Job</label>
                <select
                  value={selectedJobForInvite}
                  onChange={(e) => setSelectedJobForInvite(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="">Choose a job...</option>
                  {jobs.map((job) => (
                    <option key={job._id} value={job._id}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                <textarea
                  value={inviteMessage}
                  onChange={(e) => setInviteMessage(e.target.value)}
                  placeholder="Add a personalized message..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm h-24 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 rounded-lg hover:bg-slate-50 font-semibold text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleInvite}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold text-sm"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CandidateDetail;
