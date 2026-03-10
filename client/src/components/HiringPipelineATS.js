// @ts-nocheck
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiChevronRight, FiEdit2, FiTrash2 } from 'react-icons/fi';

const STAGES = ['shortlisted', 'screening', 'technical_interview', 'hr_interview', 'offer', 'hired', 'rejected'];
const STAGE_LABELS = {
  shortlisted: 'Shortlisted',
  screening: 'Screening',
  technical_interview: 'Technical Interview',
  hr_interview: 'HR Interview',
  offer: 'Offer',
  hired: 'Hired',
  rejected: 'Rejected'
};

const STAGE_COLORS = {
  shortlisted: 'bg-cyan-50 border-cyan-200',
  screening: 'bg-purple-50 border-purple-200',
  technical_interview: 'bg-orange-50 border-orange-200',
  hr_interview: 'bg-green-50 border-green-200',
  offer: 'bg-yellow-50 border-yellow-200',
  hired: 'bg-emerald-50 border-emerald-200',
  rejected: 'bg-red-50 border-red-200'
};

const BADGE_COLORS = {
  shortlisted: 'bg-cyan-100 text-cyan-800',
  screening: 'bg-purple-100 text-purple-800',
  technical_interview: 'bg-orange-100 text-orange-800',
  hr_interview: 'bg-green-100 text-green-800',
  offer: 'bg-yellow-100 text-yellow-800',
  hired: 'bg-emerald-100 text-emerald-800',
  rejected: 'bg-red-100 text-red-800'
};

export default function HiringPipelineATS({ jobId }) {
  const [pipeline, setPipeline] = useState({});
  const [loading, setLoading] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [showMoveModal, setShowMoveModal] = useState(false);
  const [targetStage, setTargetStage] = useState('');
  const [stageNotes, setStageNotes] = useState('');
  const [rating, setRating] = useState(0);

  useEffect(() => {
    fetchPipeline();
  }, [jobId]);

  const fetchPipeline = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get(`/api/recruiter/pipeline/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setPipeline(response.data.pipeline || {});
    } catch (error) {
      console.error('Error fetching pipeline:', error);
      alert('Error loading hiring pipeline');
    } finally {
      setLoading(false);
    }
  };

  const handleMoveCandidate = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `/api/recruiter/pipeline/${selectedCandidate._id}/stage`,
        {
          newStage: targetStage,
          notes: stageNotes,
          rating: rating
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert(`Moved to ${STAGE_LABELS[targetStage]}`);
      setShowMoveModal(false);
      fetchPipeline();
    } catch (error) {
      console.error('Error moving candidate:', error);
      alert('Error updating pipeline');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-cyan-600 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Hiring Pipeline (ATS)</h2>
        <p className="text-slate-600 mb-4">Drag candidates between stages or click to move</p>
      </div>

      {/* Pipeline Columns */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 overflow-x-auto pb-4">
        {STAGES.map(stage => (
          <div key={stage} className={`min-w-[300px] rounded-lg border-2 ${STAGE_COLORS[stage]} p-4`}>
            {/* Stage Header */}
            <div className="mb-4 pb-3 border-b border-slate-300">
              <h3 className={`font-bold text-slate-900 text-lg mb-1`}>
                {STAGE_LABELS[stage]}
              </h3>
              <p className="text-sm text-slate-600">
                {(pipeline[stage] || []).length} candidate{(pipeline[stage] || []).length !== 1 ? 's' : ''}
              </p>
            </div>

            {/* Candidate Cards */}
            <div className="space-y-3">
              {(pipeline[stage] || []).map(candidate => (
                <div
                  key={candidate._id}
                  onClick={() => {
                    setSelectedCandidate(candidate);
                    setShowMoveModal(true);
                  }}
                  className="bg-white rounded-lg p-3 shadow hover:shadow-md transition cursor-pointer border-l-4 border-transparent hover:border-cyan-500"
                >
                  {/* Candidate Info */}
                  <div className="flex gap-3 mb-2">
                    {candidate.candidateId.profilePicture && (
                      <img
                        src={candidate.candidateId.profilePicture}
                        alt={candidate.candidateId.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )}
                    <div className="flex-1">
                      <p className="font-bold text-sm text-slate-900">
                        {candidate.candidateId.name}
                      </p>
                      <p className="text-xs text-slate-600">
                        {candidate.candidateId.title}
                      </p>
                    </div>
                  </div>

                  {/* Rating */}
                  {candidate.stages.length > 0 && candidate.stages[candidate.stages.length - 1].rating && (
                    <div className="mb-2 flex items-center gap-1">
                      <span className="text-xs font-medium text-slate-700">Rating:</span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <span
                            key={i}
                            className={`text-lg ${
                              i < candidate.stages[candidate.stages.length - 1].rating
                                ? 'text-yellow-400'
                                : 'text-slate-300'
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2 pt-2 border-t border-slate-100">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedCandidate(candidate);
                        setShowMoveModal(true);
                      }}
                      className="flex-1 text-xs bg-cyan-100 text-cyan-600 hover:bg-cyan-200 rounded px-2 py-1 font-medium transition"
                    >
                      <FiChevronRight className="inline mr-1" />
                      Move
                    </button>
                  </div>
                </div>
              ))}

              {(!pipeline[stage] || pipeline[stage].length === 0) && (
                <div className="text-center py-8 text-slate-500">
                  <p className="text-sm">No candidates yet</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Move Candidate Modal */}
      {showMoveModal && selectedCandidate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-lg">
              <h3 className="text-xl font-bold">
                Move {selectedCandidate.candidateId.name}
              </h3>
              <p className="text-cyan-100 text-sm">
                to a different stage in the hiring process
              </p>
            </div>

            <div className="p-6 space-y-4">
              {/* Target Stage */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Move to stage
                </label>
                <select
                  value={targetStage}
                  onChange={(e) => setTargetStage(e.target.value)}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent"
                >
                  <option value="">Select a stage</option>
                  {STAGES.map(stage => (
                    <option key={stage} value={stage}>
                      {STAGE_LABELS[stage]}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Rating (optional)
                </label>
                <div className="flex gap-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setRating(i + 1)}
                      className={`text-3xl transition ${
                        i < rating ? 'text-yellow-400' : 'text-slate-300'
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Notes (optional)
                </label>
                <textarea
                  value={stageNotes}
                  onChange={(e) => setStageNotes(e.target.value)}
                  placeholder="Add notes for this stage..."
                  rows="3"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-cyan-600 focus:border-transparent"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => {
                    setShowMoveModal(false);
                    setTargetStage('');
                    setStageNotes('');
                    setRating(0);
                  }}
                  className="flex-1 px-4 py-2 bg-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-400 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={handleMoveCandidate}
                  disabled={!targetStage}
                  className="flex-1 px-4 py-2 bg-cyan-600 text-white rounded-lg font-medium hover:bg-cyan-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Move Candidate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
