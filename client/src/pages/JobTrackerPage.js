import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiChevronDown, FiStar, FiMessageSquare, FiX, FiTrash2 } from 'react-icons/fi';

export default function JobTrackerPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedApp, setExpandedApp] = useState(null);
  const [ratingModal, setRatingModal] = useState(null);
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState('');

  const statusColors = {
    applied: 'bg-cyan-100 text-cyan-800',
    reviewed: 'bg-purple-100 text-purple-800',
    shortlisted: 'bg-green-100 text-green-800',
    interview: 'bg-orange-100 text-orange-800',
    offer: 'bg-emerald-100 text-emerald-800',
    rejected: 'bg-red-100 text-red-800',
    withdrawn: 'bg-slate-100 text-slate-800'
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/applications/my-applications', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setApplications(response.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
      alert('Error fetching applications');
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (applicationId) => {
    if (window.confirm('Are you sure you want to withdraw this application?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.put(
          `/api/applications/application/${applicationId}/withdraw`,
          {},
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchApplications();
        alert('Application withdrawn successfully');
      } catch (error) {
        console.error('Error withdrawing application:', error);
        alert('Error withdrawing application');
      }
    }
  };

  const handleCancelInterview = async (applicationId) => {
    const reason = prompt('Enter reason for cancelling this interview:');
    if (reason === null) return;

    try {
      const token = localStorage.getItem('token');
      await axios.post(
        `/api/applications/application/${applicationId}/cancel-interview`,
        { cancellationReason: reason },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchApplications();
      alert('Interview cancelled successfully');
    } catch (error) {
      console.error('Error cancelling interview:', error);
      alert(error.response?.data?.message || 'Error cancelling interview');
    }
  };

  const handleRateSubmit = async () => {
    if (!ratingModal) return;

    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `/api/applications/application/${ratingModal}/rate`,
        { rating, comments },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchApplications();
      setRatingModal(null);
      setRating(5);
      setComments('');
      alert('Rating saved successfully');
    } catch (error) {
      console.error('Error saving rating:', error);
      alert('Error saving rating');
    }
  };

  const getStatusIcon = (status) => {
    const icons = {
      applied: '📝',
      reviewed: '👀',
      shortlisted: '⭐',
      interview: '🗣️',
      offer: '🎉',
      rejected: '❌',
      withdrawn: '🚫'
    };
    return icons[status] || '📋';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-cyan-600 border-t-transparent"></div>
          <p className="mt-4 text-slate-600">Loading your applications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">My Applications</h1>
          <p className="text-slate-600">Track your job applications and interview status</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-4">
            <p className="text-sm text-cyan-600 font-medium">Total Applications</p>
            <p className="text-2xl font-bold text-cyan-900">{applications.length}</p>
          </div>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <p className="text-sm text-green-600 font-medium">Shortlisted</p>
            <p className="text-2xl font-bold text-green-900">
              {applications.filter(a => a.status === 'shortlisted').length}
            </p>
          </div>
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
            <p className="text-sm text-orange-600 font-medium">Interviews</p>
            <p className="text-2xl font-bold text-orange-900">
              {applications.filter(a => a.status === 'interview').length}
            </p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <p className="text-sm text-emerald-600 font-medium">Offers</p>
            <p className="text-2xl font-bold text-emerald-900">
              {applications.filter(a => a.status === 'offer').length}
            </p>
          </div>
        </div>

        {/* Applications List */}
        {applications.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-slate-600 text-lg">You haven't applied to any jobs yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map(app => (
              <div key={app._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                {/* Header */}
                <button
                  onClick={() => setExpandedApp(expandedApp === app._id ? null : app._id)}
                  className="w-full p-6 flex items-center justify-between hover:bg-slate-50 transition"
                >
                  <div className="flex items-start gap-4 text-left flex-1">
                    <span className="text-3xl">{getStatusIcon(app.status)}</span>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-slate-900">{app.jobId?.title}</h3>
                      <p className="text-slate-600">{app.jobId?.company?.name}</p>
                      <div className="mt-2 flex items-center gap-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[app.status] || 'bg-slate-100'}`}>
                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                        </span>
                        <span className="text-sm text-slate-500">
                          Applied {new Date(app.appliedAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                  <FiChevronDown className={`text-slate-500 transition ${expandedApp === app._id ? 'rotate-180' : ''}`} />
                </button>

                {/* Expanded Content */}
                {expandedApp === app._id && (
                  <div className="px-6 py-4 border-t border-slate-200 bg-slate-50">
                    {/* Timeline */}
                    <div className="mb-6">
                      <h4 className="font-bold text-slate-900 mb-4">Application Timeline</h4>
                      <div className="space-y-3">
                        {app.activities?.map((activity, idx) => (
                          <div key={idx} className="flex gap-3">
                            <div className="w-8 h-8 rounded-full bg-cyan-600 flex items-center justify-center text-white text-xs font-bold">
                              ✓
                            </div>
                            <div>
                              <p className="font-medium text-slate-900 capitalize">
                                {activity.action?.replace(/_/g, ' ')}
                              </p>
                              <p className="text-sm text-slate-600">{activity.details}</p>
                              <p className="text-xs text-slate-500">
                                {new Date(activity.timestamp).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Interview Details */}
                    {app.interviewScheduled && (
                      <div className="mb-6 p-4 bg-orange-50 border border-orange-200 rounded-lg">
                        <h4 className="font-bold text-orange-900 mb-3">Interview Scheduled</h4>
                        <p className="text-sm text-orange-800">
                          <span className="font-medium">Date:</span> {new Date(app.interviewDate).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-orange-800">
                          <span className="font-medium">Type:</span> {app.interviewType}
                        </p>
                        {app.interviewNotes && (
                          <p className="text-sm text-orange-800 mt-2">
                            <span className="font-medium">Notes:</span> {app.interviewNotes}
                          </p>
                        )}
                        <button
                          onClick={() => handleCancelInterview(app._id)}
                          className="mt-3 px-3 py-2 text-sm text-red-600 border border-red-600 rounded-lg hover:bg-red-50 font-medium flex items-center gap-2"
                        >
                          <FiTrash2 size={16} /> Cancel Interview
                        </button>
                      </div>
                    )}

                    {/* Offer Details */}
                    {app.offerExtended && (
                      <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
                        <h4 className="font-bold text-emerald-900 mb-2">Offer Extended</h4>
                        {app.salary && (
                          <p className="text-sm text-emerald-800">
                            <span className="font-medium">Salary:</span> ${app.salary.toLocaleString()}
                          </p>
                        )}
                        {app.offerDetails && (
                          <p className="text-sm text-emerald-800 mt-2">{app.offerDetails}</p>
                        )}
                      </div>
                    )}

                    {/* Recruiter Comments */}
                    {app.recruiterComments && app.recruiterComments.length > 0 && (
                      <div className="mb-6 p-4 bg-cyan-50 border border-cyan-200 rounded-lg">
                        <h4 className="font-bold text-cyan-900 mb-3">Recruiter Feedback</h4>
                        <div className="space-y-3">
                          {app.recruiterComments.map((comment, idx) => (
                            <div key={idx} className="bg-white rounded p-3">
                              <div className="flex items-center justify-between mb-1">
                                <p className="font-medium text-slate-900">{comment.author?.name || 'Recruiter'}</p>
                                {comment.rating && (
                                  <div className="flex gap-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                      <FiStar
                                        key={i}
                                        size={14}
                                        className={i < comment.rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-300'}
                                      />
                                    ))}
                                  </div>
                                )}
                              </div>
                              <p className="text-sm text-slate-600">{comment.text}</p>
                              <p className="text-xs text-slate-400 mt-1">
                                {new Date(comment.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Candidate Rating */}
                    {!app.candidateRating && app.status !== 'withdrawn' && (
                      <div className="mb-6">
                        <button
                          onClick={() => setRatingModal(app._id)}
                          className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg font-medium hover:bg-cyan-700 transition"
                        >
                          <FiMessageSquare size={16} />
                          Rate This Job/Company
                        </button>
                      </div>
                    )}

                    {/* Actions */}
                    <div className="flex gap-3">
                      {app.status !== 'withdrawn' && app.status !== 'rejected' && (
                        <button
                          onClick={() => handleWithdraw(app._id)}
                          className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition"
                        >
                          Withdraw Application
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Rating Modal */}
      {ratingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-slate-900">Rate This Job</h2>
              <button
                onClick={() => setRatingModal(null)}
                className="text-slate-500 hover:text-slate-700"
              >
                <FiX size={24} />
              </button>
            </div>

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
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                placeholder="Share your experience with this job/company..."
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                rows="4"
              />
            </div>

            <div className="flex gap-4">
              <button
                onClick={handleRateSubmit}
                className="flex-1 bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-cyan-700 transition"
              >
                Submit Rating
              </button>
              <button
                onClick={() => setRatingModal(null)}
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
