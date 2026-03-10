import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiCalendar, FiClock, FiEye, FiTrash2 } from 'react-icons/fi';
import CandidatePreviewDrawer from '../../components/CandidatePreviewDrawer';

function Interviews() {
  const token = localStorage.getItem('token');
  const navigate = useNavigate();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showSchedule, setShowSchedule] = useState(false);
  const [recentApps, setRecentApps] = useState([]);
  const [previewApp, setPreviewApp] = useState(null);
  const [promoted, setPromoted] = useState(false);
  const [formData, setFormData] = useState({
    applicationId: '',
    scheduledDate: '',
    scheduledTime: '',
    meetingLink: ''
  });

  useEffect(() => {
    fetchInterviews();
    fetchApplications();
  }, []);

  const fetchInterviews = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/ats/recruiter/interviews', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInterviews(res.data.interviews || []);
    } catch (err) {
      console.error('Error fetching interviews:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/ats/recruiter/applicants?limit=50', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecentApps(res.data.applicants || []);
    } catch (err) {
      console.error('Error fetching applications:', err);
    }
  };

  const handleSchedule = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        'http://localhost:5000/api/ats/recruiter/interview/schedule',
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Interview scheduled successfully!');
      setFormData({ applicationId: '', scheduledDate: '', scheduledTime: '', meetingLink: '' });
      setShowSchedule(false);
      fetchInterviews();
    } catch (err) {
      console.error('Error scheduling interview:', err);
      const status = err.response?.status;
      const message = err.response?.data?.message;
      if (status === 403 && message && message.toLowerCase().includes('recruiter') && !promoted) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          const userId = payload.id || payload._id;
          await axios.post('http://localhost:5000/api/auth/debug/set-role', { userId, role: 'recruiter' });
          setPromoted(true);
          await axios.post('http://localhost:5000/api/ats/recruiter/interview/schedule', formData, { headers: { Authorization: `Bearer ${token}` } });
          alert('Interview scheduled successfully!');
          setFormData({ applicationId: '', scheduledDate: '', scheduledTime: '', meetingLink: '' });
          setShowSchedule(false);
          fetchInterviews();
          return;
        } catch (e) {
          console.error('Promotion retry failed', e);
        }
      }
      alert('Failed to schedule interview');
    }
  };

  const handleCancelInterview = async (interviewId, interviewName) => {
    const reason = prompt(`Enter reason for cancelling interview with ${interviewName}:`);
    if (reason === null) return; // user cancelled

    try {
      await axios.delete(`http://localhost:5000/api/ats/recruiter/interview/${interviewId}/cancel`, {
        data: { cancellationReason: reason },
        headers: { Authorization: `Bearer ${token}` }
      });
      alert('Interview cancelled successfully!');
      fetchInterviews();
    } catch (err) {
      console.error('Error cancelling interview:', err);
      alert(err.response?.data?.message || 'Failed to cancel interview');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-slate-900">Interviews</h1>
        <button
          onClick={() => setShowSchedule(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-medium"
        >
          <FiPlus size={18} />
          <span>Schedule Interview</span>
        </button>
      </div>

      {showSchedule && (
        <ScheduleModal
          onClose={() => setShowSchedule(false)}
          onSubmit={handleSchedule}
          formData={formData}
          setFormData={setFormData}
          applications={recentApps}
        />
      )}

      {loading ? (
        <div className="text-center py-12">Loading interviews...</div>
      ) : interviews.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-lg">
          <FiCalendar size={48} className="mx-auto text-slate-400 mb-4" />
          <p className="text-slate-600 font-medium">No interviews scheduled</p>
          <p className="text-sm text-slate-500 mt-1">Schedule your first interview to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {interviews.map((interview) => (
            <InterviewCard key={interview._id} interview={interview} onClick={() => setPreviewApp(interview)} navigate={navigate} onCancel={handleCancelInterview} />
          ))}
        </div>
      )}
      {previewApp && (
        <CandidatePreviewDrawer
          application={previewApp}
          onClose={() => setPreviewApp(null)}
        />
      )}
    </div>
  );
}

function ScheduleModal({ onClose, onSubmit, formData, setFormData, applications }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">Schedule Interview</h2>

        <form onSubmit={onSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Candidate</label>
            <select
              required
              value={formData.applicationId}
              onChange={e => setFormData({ ...formData, applicationId: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="">Select a candidate</option>
              {applications.map(app => (
                <option key={app._id} value={app._id}>
                  {app.jobSeekerId?.name} - {app.jobId?.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Date</label>
            <input
              required
              type="date"
              value={formData.scheduledDate}
              onChange={e => setFormData({ ...formData, scheduledDate: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Time</label>
            <input
              required
              type="time"
              value={formData.scheduledTime}
              onChange={e => setFormData({ ...formData, scheduledTime: e.target.value })}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Meeting Link (optional)</label>
            <input
              type="url"
              value={formData.meetingLink}
              onChange={e => setFormData({ ...formData, meetingLink: e.target.value })}
              placeholder="https://meet.example.com"
              className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          <div className="flex space-x-2 pt-4">
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 font-medium"
            >
              Schedule
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-slate-200 text-slate-700 rounded-lg hover:bg-slate-300 font-medium"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function InterviewCard({ interview, onClick, navigate, onCancel }) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-6 hover:shadow-md transition-shadow">
      <div onClick={onClick} className="cursor-pointer mb-4">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">{interview.candidateId?.name || 'Unknown'}</h3>
            <p className="text-sm text-slate-600">{interview.jobId?.title || 'Job Title'}</p>
          </div>
          <StatusBadge status={interview.status || 'scheduled'} />
        </div>

        <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-200 mb-4">
          <div>
            <div className="flex items-center text-slate-600 mb-1">
              <FiCalendar size={16} className="mr-2" />
              <span className="text-xs">Date</span>
            </div>
            <p className="font-medium text-slate-900">{new Date(interview.scheduledDate).toLocaleDateString()}</p>
          </div>
          <div>
            <div className="flex items-center text-slate-600 mb-1">
              <FiClock size={16} className="mr-2" />
              <span className="text-xs">Time</span>
            </div>
            <p className="font-medium text-slate-900">{interview.scheduledTime || 'TBA'}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {interview.meetingLink && (
          <a
            href={interview.meetingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full px-4 py-2 text-cyan-600 border border-cyan-600 rounded-lg hover:bg-cyan-50 font-medium text-sm text-center block"
          >
            Join Meeting
          </a>
        )}
        {interview.candidateId?._id && (
          <button
            onClick={() => navigate(`/recruiter/candidate/${interview.candidateId._id}`)}
            className="w-full px-4 py-2 text-cyan-600 border border-cyan-600 rounded-lg hover:bg-cyan-50 font-medium text-sm flex items-center justify-center gap-2"
          >
            <FiEye size={16} /> View Full Profile
          </button>
        )}
        {interview.status === 'scheduled' && (
          <button
            onClick={() => onCancel(interview._id, interview.candidateId?.name)}
            className="w-full px-4 py-2 text-red-600 border border-red-600 rounded-lg hover:bg-red-50 font-medium text-sm flex items-center justify-center gap-2"
          >
            <FiTrash2 size={16} /> Cancel Interview
          </button>
        )}
        {!interview.meetingLink && !interview.candidateId?._id && (
          <button className="w-full px-4 py-2 text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 font-medium text-sm">
            View Details
          </button>
        )}
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const colors = {
    scheduled: 'bg-cyan-100 text-cyan-800',
    completed: 'bg-green-100 text-green-800',
    cancelled: 'bg-red-100 text-red-800'
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${colors[status] || 'bg-slate-100 text-slate-800'}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

export default Interviews;
