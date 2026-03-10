// @ts-nocheck
import React, { useState } from 'react';
import { FiX, FiGithub, FiLinkedin, FiGlobe, FiMail, FiPhone, FiMapPin, FiBriefcase, FiCalendar, FiDollarSign } from 'react-icons/fi';
import axios from 'axios';

export default function CandidatePreviewModal({ candidate, isOpen, onClose, onViewProfile, onShortlist, onContact }) {
  const [isShortlisting, setIsShortlisting] = useState(false);
  const [showContactOptions, setShowContactOptions] = useState(false);
  const [selectedAction, setSelectedAction] = useState('');

  if (!isOpen || !candidate) return null;

  const handleShortlist = async () => {
    setIsShortlisting(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        '/api/recruiter/shortlist',
        {
          candidateId: candidate._id,
          tags: []
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      onShortlist && onShortlist();
      alert('Candidate added to shortlist');
    } catch (error) {
      console.error('Error shortlisting candidate:', error);
      alert('Error shortlisting candidate');
    } finally {
      setIsShortlisting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-start">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-2">{candidate.name}</h2>
            <p className="text-cyan-100">{candidate.title}</p>
            {candidate.currentCompany && (
              <p className="text-cyan-100 text-sm">{candidate.currentCompany}</p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-cyan-800 p-2 rounded"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Profile Picture */}
          {candidate.profilePicture && (
            <div className="flex justify-center">
              <img
                src={candidate.profilePicture}
                alt={candidate.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-cyan-200"
              />
            </div>
          )}

          {/* Contact Information */}
          <div className="bg-slate-50 rounded-lg p-4">
            <h3 className="font-semibold text-slate-900 mb-3">Contact Information</h3>
            <div className="space-y-2">
              {candidate.email && (
                <div className="flex items-center gap-3 text-slate-700">
                  <FiMail className="text-cyan-600" />
                  <a href={`mailto:${candidate.email}`} className="hover:underline">
                    {candidate.email}
                  </a>
                </div>
              )}
              {candidate.phone && (
                <div className="flex items-center gap-3 text-slate-700">
                  <FiPhone className="text-cyan-600" />
                  <a href={`tel:${candidate.phone}`} className="hover:underline">
                    {candidate.phone}
                  </a>
                </div>
              )}
              {candidate.location && (
                <div className="flex items-center gap-3 text-slate-700">
                  <FiMapPin className="text-cyan-600" />
                  {candidate.location}
                </div>
              )}
            </div>

            {/* Social Links */}
            {(candidate.linkedin || candidate.github || candidate.portfolio) && (
              <div className="flex gap-3 mt-4 pt-4 border-t border-slate-200">
                {candidate.linkedin && (
                  <a
                    href={candidate.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-600 hover:text-cyan-700"
                  >
                    <FiLinkedin size={20} />
                  </a>
                )}
                {candidate.github && (
                  <a
                    href={candidate.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-700 hover:text-slate-900"
                  >
                    <FiGithub size={20} />
                  </a>
                )}
                {candidate.portfolio && (
                  <a
                    href={candidate.portfolio}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-600 hover:text-cyan-700"
                  >
                    <FiGlobe size={20} />
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Key Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            {candidate.totalExperienceYears !== undefined && (
              <div className="bg-cyan-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FiBriefcase className="text-cyan-600" />
                  <span className="text-sm font-medium text-slate-600">Experience</span>
                </div>
                <p className="text-2xl font-bold text-slate-900">
                  {candidate.totalExperienceYears} <span className="text-sm">years</span>
                </p>
              </div>
            )}

            {candidate.noticePeriod && (
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FiCalendar className="text-green-600" />
                  <span className="text-sm font-medium text-slate-600">Notice Period</span>
                </div>
                <p className="text-lg font-bold text-slate-900 capitalize">
                  {candidate.noticePeriod}
                </p>
              </div>
            )}

            {candidate.expectedSalaryMin && (
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FiDollarSign className="text-purple-600" />
                  <span className="text-sm font-medium text-slate-600">Expected Salary</span>
                </div>
                <p className="text-lg font-bold text-slate-900">
                  ${(candidate.expectedSalaryMin / 1000).toFixed(0)}K
                  {candidate.expectedSalaryMax && ` - $${(candidate.expectedSalaryMax / 1000).toFixed(0)}K`}
                </p>
              </div>
            )}

            {candidate.workMode && (
              <div className="bg-orange-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <FiBriefcase className="text-orange-600" />
                  <span className="text-sm font-medium text-slate-600">Work Mode</span>
                </div>
                <p className="text-lg font-bold text-slate-900 capitalize">
                  {candidate.workMode}
                </p>
              </div>
            )}
          </div>

          {/* Skills */}
          {candidate.skillsWithExperience && candidate.skillsWithExperience.length > 0 && (
            <div className="bg-slate-50 rounded-lg p-4">
              <h3 className="font-semibold text-slate-900 mb-3">Top Skills</h3>
              <div className="flex flex-wrap gap-2">
                {candidate.skillsWithExperience.slice(0, 8).map((skill, idx) => (
                  <div
                    key={idx}
                    className="px-3 py-2 bg-cyan-100 text-cyan-800 rounded-full text-sm font-medium"
                  >
                    <span>{skill.skill}</span>
                    {skill.yearsOfExperience && (
                      <span className="ml-1 text-xs opacity-75">({skill.yearsOfExperience}y)</span>
                    )}
                  </div>
                ))}
                {candidate.skillsWithExperience.length > 8 && (
                  <div className="px-3 py-2 bg-slate-200 text-slate-800 rounded-full text-sm font-medium">
                    +{candidate.skillsWithExperience.length - 8} more
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Education */}
          {candidate.education && candidate.education.length > 0 && (
            <div className="bg-slate-50 rounded-lg p-4">
              <h3 className="font-semibold text-slate-900 mb-3">Education</h3>
              <div className="space-y-2">
                {candidate.education.slice(0, 2).map((edu, idx) => (
                  <div key={idx} className="text-sm">
                    <p className="font-medium text-slate-900">{edu.degree} in {edu.field}</p>
                    <p className="text-slate-600">{edu.school}</p>
                    {edu.graduationYear && (
                      <p className="text-xs text-slate-500">Graduated: {edu.graduationYear}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4 border-t border-slate-200">
            <button
              onClick={() => onViewProfile(candidate._id)}
              className="flex-1 bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-700 transition"
            >
              View Full Profile
            </button>
            <button
              onClick={handleShortlist}
              disabled={isShortlisting}
              className="flex-1 bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition disabled:opacity-50"
            >
              {isShortlisting ? 'Adding...' : 'Shortlist'}
            </button>
            <button
              onClick={() => setShowContactOptions(!showContactOptions)}
              className="flex-1 bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition"
            >
              Contact
            </button>
          </div>

          {/* Contact Options */}
          {showContactOptions && (
            <div className="bg-purple-50 rounded-lg p-4 space-y-2">
              <button
                onClick={() => {
                  onContact && onContact(candidate._id, 'email');
                  setShowContactOptions(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-purple-100 rounded transition flex items-center gap-2"
              >
                <FiMail className="text-purple-600" />
                Send Email
              </button>
              <button
                onClick={() => {
                  onContact && onContact(candidate._id, 'message');
                  setShowContactOptions(false);
                }}
                className="w-full text-left px-4 py-2 hover:bg-purple-100 rounded transition flex items-center gap-2"
              >
                <FiBriefcase className="text-purple-600" />
                Send Message
              </button>
              {candidate.phone && (
                <button
                  onClick={() => {
                    onContact && onContact(candidate._id, 'call');
                    setShowContactOptions(false);
                  }}
                  className="w-full text-left px-4 py-2 hover:bg-purple-100 rounded transition flex items-center gap-2"
                >
                  <FiPhone className="text-purple-600" />
                  Call Candidate
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
