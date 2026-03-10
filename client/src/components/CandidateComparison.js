// @ts-nocheck
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiX, FiCheck } from 'react-icons/fi';

export default function CandidateComparison({ candidateIds, isOpen, onClose }) {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && candidateIds && candidateIds.length > 0) {
      fetchComparison();
    }
  }, [isOpen, candidateIds]);

  const fetchComparison = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        '/api/recruiter/compare',
        { candidateIds },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCandidates(response.data.candidates || []);
    } catch (error) {
      console.error('Error fetching comparison:', error);
      alert('Error loading comparison');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-cyan-600 border-t-transparent"></div>
          <p className="mt-4 text-slate-600">Loading comparison...</p>
        </div>
      </div>
    );
  }

  const comparisionFields = [
    {
      label: 'Experience',
      key: 'totalExperienceYears',
      format: (val) => val ? `${val} years` : 'N/A'
    },
    {
      label: 'Current Title',
      key: 'title',
      format: (val) => val || 'N/A'
    },
    {
      label: 'Current Company',
      key: 'currentCompany',
      format: (val) => val || 'N/A'
    },
    {
      label: 'Location',
      key: 'location',
      format: (val) => val || 'N/A'
    },
    {
      label: 'Expected Salary',
      key: 'expectedSalaryMin',
      format: (val, candidate) =>
        candidate.expectedSalaryMin
          ? `$${(candidate.expectedSalaryMin / 1000).toFixed(0)}K - $${(candidate.expectedSalaryMax / 1000).toFixed(0)}K`
          : 'N/A'
    },
    {
      label: 'Notice Period',
      key: 'noticePeriod',
      format: (val) => val || 'N/A'
    },
    {
      label: 'Education',
      key: 'education',
      format: (val) =>
        val && val.length > 0 ? val.map((e) => `${e.degree} in ${e.field}`).join(', ') : 'N/A'
    },
    {
      label: 'Skills Count',
      key: 'skillsWithExperience',
      format: (val) => val ? val.length : 0
    }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">
            Candidate Comparison ({candidates.length})
          </h2>
          <button
            onClick={onClose}
            className="text-white hover:bg-cyan-800 p-2 rounded transition"
          >
            <FiX size={24} />
          </button>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-100 border-b-2 border-slate-300">
                <th className="px-6 py-4 text-left font-bold text-slate-900 min-w-[200px]">
                  Attribute
                </th>
                {candidates.map((candidate) => (
                  <th key={candidate._id} className="px-6 py-4 text-left font-bold text-slate-900 min-w-[250px]">
                    <div className="flex flex-col gap-2">
                      {candidate.profilePicture && (
                        <img
                          src={candidate.profilePicture}
                          alt={candidate.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      )}
                      <div>
                        <p className="font-bold text-slate-900">{candidate.name}</p>
                        <p className="text-sm text-slate-600">{candidate.title}</p>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisionFields.map((field, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                  <td className="px-6 py-4 font-semibold text-slate-900 border-r border-slate-200">
                    {field.label}
                  </td>
                  {candidates.map((candidate) => (
                    <td
                      key={`${candidate._id}-${field.key}`}
                      className="px-6 py-4 text-slate-700 border-r border-slate-200"
                    >
                      {field.format(candidate[field.key], candidate)}
                    </td>
                  ))}
                </tr>
              ))}

              {/* Skills Comparison */}
              <tr className="bg-slate-50 border-t-2 border-slate-300">
                <td className="px-6 py-4 font-semibold text-slate-900">Top Skills</td>
                {candidates.map((candidate) => (
                  <td key={`${candidate._id}-skills`} className="px-6 py-4 border-r border-slate-200">
                    {candidate.skillsWithExperience && candidate.skillsWithExperience.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {candidate.skillsWithExperience.slice(0, 5).map((skill, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-cyan-100 text-cyan-800 rounded-full text-xs font-medium"
                          >
                            {skill.skill}
                            {skill.yearsOfExperience && (
                              <span className="ml-1 opacity-75">({skill.yearsOfExperience}y)</span>
                            )}
                          </span>
                        ))}
                        {candidate.skillsWithExperience.length > 5 && (
                          <span className="px-3 py-1 bg-slate-200 text-slate-800 rounded-full text-xs font-medium">
                            +{candidate.skillsWithExperience.length - 5} more
                          </span>
                        )}
                      </div>
                    ) : (
                      <p className="text-slate-500">No skills listed</p>
                    )}
                  </td>
                ))}
              </tr>

              {/* Certifications */}
              <tr className="bg-white">
                <td className="px-6 py-4 font-semibold text-slate-900">Certifications</td>
                {candidates.map((candidate) => (
                  <td key={`${candidate._id}-certs`} className="px-6 py-4 border-r border-slate-200">
                    {candidate.certifications && candidate.certifications.length > 0 ? (
                      <div className="space-y-2">
                        {candidate.certifications.slice(0, 3).map((cert, idx) => (
                          <div key={idx} className="text-sm">
                            <p className="font-medium text-slate-900">{cert.title}</p>
                            <p className="text-xs text-slate-600">{cert.issuer}</p>
                          </div>
                        ))}
                        {candidate.certifications.length > 3 && (
                          <p className="text-xs text-slate-500 font-medium">
                            +{candidate.certifications.length - 3} more
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="text-slate-500 text-sm">No certifications</p>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 border-t border-slate-200 p-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-cyan-600 text-white rounded-lg font-medium hover:bg-cyan-700 transition"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
}
