import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiCalendar, FiClock, FiUser, FiPhone, FiMail, FiCheckCircle, FiXCircle, FiClock as FiReschedule } from 'react-icons/fi';

export default function InterviewInvites() {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [rescheduleData, setRescheduleData] = useState({
    proposedDate: '',
    proposedTime: '',
    reason: ''
  });
  const [actionLoading, setActionLoading] = useState(false);

  useEffect(() => {
    fetchInterviewInvites();
  }, []);

  const fetchInterviewInvites = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/api/interview-invites', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInterviews(response.data.interviews);
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch interview invites');
      console.error('Error fetching interviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = async (interviewId) => {
    try {
      setActionLoading(true);
      const token = localStorage.getItem('token');
      await axios.post(
        `http://localhost:5000/api/interview-invites/${interviewId}/accept`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      // Update local state
      setInterviews(interviews.map(i =>
        i._id === interviewId
          ? { ...i, candidateConfirmed: true, candidateResponse: 'accepted', candidateConfirmedAt: new Date() }
          : i
      ));
      setSelectedInterview(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to accept interview');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReject = async (interviewId) => {
    if (!window.confirm('Are you sure you want to reject this interview?')) return;

    try {
      setActionLoading(true);
      const token = localStorage.getItem('token');
      await axios.post(
        `http://localhost:5000/api/interview-invites/${interviewId}/reject`,
        { rejectionReason: 'Candidate declined' },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setInterviews(interviews.filter(i => i._id !== interviewId));
      setSelectedInterview(null);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to reject interview');
    } finally {
      setActionLoading(false);
    }
  };

  const handleReschedule = async (interviewId) => {
    if (!rescheduleData.proposedDate || !rescheduleData.proposedTime) {
      alert('Please select date and time');
      return;
    }

    try {
      setActionLoading(true);
      const token = localStorage.getItem('token');
      await axios.post(
        `http://localhost:5000/api/interview-invites/${interviewId}/reschedule`,
        rescheduleData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert('Reschedule request submitted! The recruiter will review your request.');
      setShowRescheduleModal(false);
      setRescheduleData({ proposedDate: '', proposedTime: '', reason: '' });
      fetchInterviewInvites();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to request reschedule');
    } finally {
      setActionLoading(false);
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getStatusBadge = (interview) => {
    if (interview.candidateResponse === 'accepted') {
      return <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">✓ Accepted</span>;
    }
    return <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-medium">⧖ Pending Response</span>;
  };

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Loading interviews...</div>;
  }

  if (interviews.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-6">Interview Invites</h1>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-8 text-center">
          <p className="text-gray-600 text-lg">No pending interview invites</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Interview Invites</h1>
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="space-y-4">
        {interviews.map((interview) => (
          <div
            key={interview._id}
            className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-900">{interview.jobId?.title}</h3>
                <p className="text-gray-600">{interview.jobId?.company}</p>
              </div>
              {getStatusBadge(interview)}
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4 text-gray-700">
              <div className="flex items-center gap-2">
                <FiCalendar className="text-blue-600" />
                <span>{formatDate(interview.scheduledDate)}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiClock className="text-blue-600" />
                <span>{interview.scheduledTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <FiPhone className="text-blue-600" />
                <span>{interview.type} Interview</span>
              </div>
              {interview.meetingPlatform && (
                <div className="flex items-center gap-2">
                  <FiPhone className="text-blue-600" />
                  <span>{interview.meetingPlatform}</span>
                </div>
              )}
            </div>

            <div className="bg-gray-50 p-4 rounded mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">Recruiter Information</h4>
              <div className="space-y-1 text-sm text-gray-700">
                <div className="flex items-center gap-2">
                  <FiUser className="text-gray-500" />
                  <span>{interview.recruiterId?.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiMail className="text-gray-500" />
                  <span>{interview.recruiterId?.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <FiPhone className="text-gray-500" />
                  <span>{interview.recruiterId?.phone}</span>
                </div>
              </div>
            </div>

            {interview.description && (
              <p className="text-gray-700 mb-4 bg-blue-50 p-3 rounded">
                <strong>Description:</strong> {interview.description}
              </p>
            )}

            {interview.meetingLink && (
              <p className="text-gray-700 mb-4 bg-green-50 p-3 rounded">
                <strong>Meeting Link:</strong>{' '}
                <a href={interview.meetingLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                  {interview.meetingLink}
                </a>
              </p>
            )}

            <div className="flex gap-3">
              {interview.candidateResponse !== 'accepted' && (
                <>
                  <button
                    onClick={() => handleAccept(interview._id)}
                    disabled={actionLoading}
                    className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-medium disabled:opacity-50"
                  >
                    <FiCheckCircle />
                    Accept
                  </button>
                  <button
                    onClick={() => handleReject(interview._id)}
                    disabled={actionLoading}
                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-medium disabled:opacity-50"
                  >
                    <FiXCircle />
                    Reject
                  </button>
                </>
              )}
              <button
                onClick={() => {
                  setSelectedInterview(interview);
                  setShowRescheduleModal(true);
                }}
                disabled={actionLoading}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium disabled:opacity-50"
              >
                <FiReschedule />
                Reschedule
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Reschedule Modal */}
      {showRescheduleModal && selectedInterview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h2 className="text-2xl font-bold mb-4">Request Reschedule</h2>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Proposed Date
              </label>
              <input
                type="date"
                value={rescheduleData.proposedDate}
                onChange={(e) => setRescheduleData({ ...rescheduleData, proposedDate: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Proposed Time
              </label>
              <input
                type="time"
                value={rescheduleData.proposedTime}
                onChange={(e) => setRescheduleData({ ...rescheduleData, proposedTime: e.target.value })}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reason (Optional)
              </label>
              <textarea
                value={rescheduleData.reason}
                onChange={(e) => setRescheduleData({ ...rescheduleData, reason: e.target.value })}
                placeholder="Let us know why you need to reschedule..."
                className="w-full border border-gray-300 rounded px-3 py-2"
                rows="3"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowRescheduleModal(false);
                  setRescheduleData({ proposedDate: '', proposedTime: '', reason: '' });
                }}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 px-4 py-2 rounded font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => handleReschedule(selectedInterview._id)}
                disabled={actionLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-medium disabled:opacity-50"
              >
                {actionLoading ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
