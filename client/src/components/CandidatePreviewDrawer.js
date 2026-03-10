// @ts-nocheck
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiX } from 'react-icons/fi';

/**
 * Drawer component showing a quick view of a candidate/application.  Used in
 * several recruiter screens (job-specific, dashboard overview, etc.).
 */
function CandidatePreviewDrawer({ application, onClose, onStageChange }) {
  const navigate = useNavigate();
  const location = useLocation();
  if (!application) return null;
  const candidate = application.jobSeekerId || {};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex">
      <div className="bg-white w-full max-w-md ml-auto h-full overflow-auto p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-600 hover:text-slate-900"
        >
          <FiX size={24} />
        </button>
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">{candidate.name}</h2>
          <p className="text-sm text-slate-600">{candidate.email}</p>
          <p className="text-sm text-slate-600">{candidate.title}</p>
          {candidate.location && <p className="text-sm text-slate-600">{candidate.location}</p>}
          <div className="space-y-2">
            <button
              className="w-full px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
              onClick={() => {
                navigate(`/recruiter/candidate/${candidate._id}`, { state: { from: '/recruiter' } });
              }}
            >
              View Full Profile
            </button>
            <button
              className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              onClick={() => {
                onStageChange && onStageChange(application._id, 'shortlisted');
                onClose();
              }}
            >
              Shortlist Candidate
            </button>
            <button
              className="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
              onClick={() => {
                onStageChange && onStageChange(application._id, 'rejected');
                onClose();
              }}
            >
              Reject Candidate
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CandidatePreviewDrawer;
