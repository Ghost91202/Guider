import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiChevronLeft, FiMail, FiPhone, FiLinkedin, FiGithub, FiGlobe, FiStar, FiMessageSquare, FiAward } from 'react-icons/fi';

export default function CandidateProfilePage() {
  const { candidateId } = useParams();
  const navigate = useNavigate();
  const [candidate, setCandidates] = useState(null);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [ratingModal, setRatingModal] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [applicationId, setApplicationId] = useState(null);

  useEffect(() => {
    fetchCandidateProfile();
  }, [candidateId]);

  const fetchCandidateProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/applications/recruiter/candidate/${candidateId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCandidates(response.data.candidate);
      setRatings(response.data.ratings || []);
    } catch (error) {
      console.error('Error fetching candidate profile:', error);
      alert('Error loading candidate profile');
      navigate(-1);
    } finally {
      setLoading(false);
    }
  };

  const handleRateCandidate = async () => {
    if (!applicationId) {
      alert('Please select an application to rate');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `/api/applications/recruiter/application/${applicationId}/rate`,
        { rating, comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRatingModal(false);
      setRating(5);
      setComment('');
      setApplicationId(null);
      fetchCandidateProfile();
      alert('Rating saved successfully');
    } catch (error) {
      console.error('Error saving rating:', error);
      alert('Error saving rating');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-cyan-600 border-t-transparent"></div>
          <p className="mt-4 text-slate-600">Loading candidate profile...</p>
        </div>
      </div>
    );
  }

  if (!candidate) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-600 text-lg mb-4">Candidate not found</p>
          <button
            onClick={() => navigate(-1)}
            className="bg-cyan-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-cyan-700"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const avgRating = ratings.length > 0 ? (ratings.reduce((sum, r) => sum + (r.recruiterRating || 0), 0) / ratings.length).toFixed(1) : 0;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto p-6">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-cyan-600 hover:text-cyan-700 mb-6 font-medium"
        >
          <FiChevronLeft /> Back
        </button>

        {/* Header Card */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-6">
          <div className="flex items-start gap-6">
            {candidate.profilePicture && (
              <img
                src={candidate.profilePicture}
                alt={candidate.name}
                className="w-32 h-32 rounded-lg object-cover"
              />
            )}
            <div className="flex-1">
              <h1 className="text-4xl font-bold text-slate-900 mb-2">{candidate.name}</h1>
              <p className="text-2xl text-cyan-600 font-medium mb-2">{candidate.title}</p>
              <p className="text-slate-600 mb-4">{candidate.bio}</p>

              {/* Contact Info */}
              <div className="flex flex-wrap gap-4 mb-4">
                {candidate.email && (
                  <a href={`mailto:${candidate.email}`} className="flex items-center gap-2 text-slate-700 hover:text-cyan-600">
                    <FiMail /> {candidate.email}
                  </a>
                )}
                {candidate.phone && (
                  <a href={`tel:${candidate.phone}`} className="flex items-center gap-2 text-slate-700 hover:text-cyan-600">
                    <FiPhone /> {candidate.phone}
                  </a>
                )}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                {candidate.linkedinProfile && (
                  <a
                    href={candidate.linkedinProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-600 hover:text-cyan-700"
                  >
                    <FiLinkedin size={24} />
                  </a>
                )}
                {candidate.githubProfile && (
                  <a
                    href={candidate.githubProfile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 hover:text-slate-900"
                  >
                    <FiGithub size={24} />
                  </a>
                )}
                {candidate.portfolioWebsite && (
                  <a
                    href={candidate.portfolioWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-purple-600 hover:text-purple-700"
                  >
                    <FiGlobe size={24} />
                  </a>
                )}
              </div>
            </div>

            {/* Rating Badge */}
            {avgRating > 0 && (
              <div className="text-center bg-yellow-50 rounded-lg p-4">
                <div className="flex justify-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar
                      key={i}
                      className={i < Math.round(avgRating) ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}
                    />
                  ))}
                </div>
                <p className="text-2xl font-bold text-slate-900">{avgRating}</p>
                <p className="text-sm text-slate-600">{ratings.length} ratings</p>
              </div>
            )}
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <p className="text-3xl font-bold text-cyan-600">{candidate.totalExperienceYears}+</p>
            <p className="text-sm text-slate-600">Years Experience</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <p className="text-3xl font-bold text-green-600">{candidate.skillsWithExperience?.length || 0}</p>
            <p className="text-sm text-slate-600">Skills</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <p className="text-3xl font-bold text-purple-600">{candidate.profileCompleteness || 0}%</p>
            <p className="text-sm text-slate-600">Profile Complete</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4 text-center">
            <p className="text-lg font-bold text-slate-900">{candidate.workMode}</p>
            <p className="text-sm text-slate-600">Work Mode</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Skills */}
            {candidate.skillsWithExperience && candidate.skillsWithExperience.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Skills & Expertise</h2>
                <div className="space-y-3">
                  {candidate.skillsWithExperience.map((skill, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{skill.skill}</p>
                        <p className="text-sm text-slate-600">
                          {skill.yearsOfExperience} years • {skill.proficiencyLevel}
                        </p>
                      </div>
                      <div className="flex gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-2 h-6 rounded-full ${
                              i < (skill.proficiencyLevel === 'Expert' ? 5 : skill.proficiencyLevel === 'Advanced' ? 4 : skill.proficiencyLevel === 'Intermediate' ? 3 : 2)
                                ? 'bg-cyan-600'
                                : 'bg-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Education */}
            {candidate.education && candidate.education.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Education</h2>
                <div className="space-y-4">
                  {candidate.education.map((edu, idx) => (
                    <div key={idx} className="border-b border-slate-200 pb-4 last:border-b-0">
                      <p className="font-bold text-slate-900">{edu.degree} in {edu.field}</p>
                      <p className="text-slate-600">{edu.school}</p>
                      <p className="text-sm text-slate-500">Graduated {new Date(edu.graduationDate).getFullYear()}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Experience */}
            {candidate.experience && candidate.experience.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Experience</h2>
                <div className="space-y-4">
                  {candidate.experience.map((exp, idx) => (
                    <div key={idx} className="border-b border-slate-200 pb-4 last:border-b-0">
                      <p className="font-bold text-slate-900">{exp.position}</p>
                      <p className="text-slate-600">{exp.company}</p>
                      <p className="text-sm text-slate-500">
                        {new Date(exp.startDate).toLocaleDateString()} - {exp.endDate ? new Date(exp.endDate).toLocaleDateString() : 'Present'}
                      </p>
                      {exp.description && <p className="text-slate-600 mt-2">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Certifications */}
            {candidate.certifications && candidate.certifications.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <FiAward /> Certifications & Achievements
                </h2>
                <div className="space-y-3">
                  {candidate.certifications.map((cert, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 bg-cyan-50 rounded-lg">
                      <FiAward className="text-cyan-600 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{cert.name}</p>
                        <p className="text-sm text-slate-600">{cert.issuer}</p>
                        {cert.credentialURL && (
                          <a href={cert.credentialURL} target="_blank" rel="noopener noreferrer" className="text-xs text-cyan-600 hover:text-cyan-700">
                            View Credential →
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Availability */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Availability</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-slate-600">Notice Period</p>
                  <p className="font-medium text-slate-900 capitalize">{candidate.noticePeriod || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Actively Looking</p>
                  <p className="font-medium text-slate-900">{candidate.activelyLooking ? '✅ Yes' : '❌ No'}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Willing to Relocate</p>
                  <p className="font-medium text-slate-900">{candidate.willingToRelocate ? '✅ Yes' : '❌ No'}</p>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Preferences</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-slate-600">Work Mode</p>
                  <p className="font-medium text-slate-900 capitalize">{candidate.workMode || 'Any'}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-600">Preferred Locations</p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {candidate.preferredLocations?.map((loc, idx) => (
                      <span key={idx} className="px-2 py-1 bg-cyan-100 text-cyan-800 rounded text-xs font-medium">
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Salary */}
            {candidate.expectedSalary && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-2">Salary Expectations</h3>
                <p className="text-2xl font-bold text-green-600">${candidate.expectedSalary.toLocaleString()}</p>
              </div>
            )}

            {/* Rate Candidate */}
            <button
              onClick={() => setRatingModal(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-cyan-600 text-white rounded-lg font-medium hover:bg-cyan-700 transition"
            >
              <FiMessageSquare size={18} />
              Rate Candidate
            </button>
          </div>
        </div>

        {/* Ratings History */}
        {ratings.length > 0 && (
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Rating History</h2>
            <div className="space-y-4">
              {ratings.map((rating, idx) => (
                <div key={idx} className="border-b border-slate-200 pb-4 last:border-b-0">
                  {rating.recruiterRating && (
                    <>
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-slate-900">From: {rating.jobId?.title}</p>
                        <div className="flex gap-1">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <FiStar
                              key={i}
                              className={i < rating.recruiterRating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-slate-600">{rating.recruiterComments?.[0]?.text}</p>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Rating Modal */}
      {ratingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Rate This Candidate</h2>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Rating
              </label>
              <div className="flex gap-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setRating(i + 1)}
                    className="p-2 hover:bg-slate-100 rounded transition"
                  >
                    <FiStar
                      size={24}
                      className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Comments
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your feedback about this candidate..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                rows="4"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleRateCandidate}
                className="flex-1 bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-700 transition"
              >
                Submit Rating
              </button>
              <button
                onClick={() => setRatingModal(false)}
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
