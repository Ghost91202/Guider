// @ts-nocheck
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiCheck, FiX, FiClock, FiTrash2 } from 'react-icons/fi';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function MyInvites() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const headers = { headers: { Authorization: `Bearer ${token}` } };

  const [sentInvites, setSentInvites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('sent'); // 'sent' or 'received'

  useEffect(() => {
    fetchInvites();
  }, []);

  const fetchInvites = async () => {
    try {
      setLoading(true);
      // For now, we'll get recruiter's sent invites from their profile
      const res = await axios.get(`${API}/api/profile`, headers);
      setSentInvites(res.data.sentInvites || []);
    } catch (err) {
      console.error('Failed to load invites', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRetractInvite = async (inviteId) => {
    if (!window.confirm('Are you sure you want to retract this invite?')) return;
    try {
      // TODO: Add endpoint to retract invites
      alert('Invite retracted');
      fetchInvites();
    } catch (err) {
      console.error('Failed to retract invite', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mb-4"></div>
          <p className="text-slate-600">Loading invites...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">My Invites</h1>
          <p className="text-slate-600">Manage your candidate invitations</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b">
          <button
            onClick={() => setActiveTab('sent')}
            className={`px-6 py-3 font-semibold text-lg border-b-4 transition ${
              activeTab === 'sent'
                ? 'text-cyan-600 border-cyan-600'
                : 'text-slate-600 border-transparent hover:border-slate-300'
            }`}
          >
            Sent Invites ({sentInvites.length})
          </button>
          <button
            onClick={() => setActiveTab('received')}
            className={`px-6 py-3 font-semibold text-lg border-b-4 transition ${
              activeTab === 'received'
                ? 'text-cyan-600 border-cyan-600'
                : 'text-slate-600 border-transparent hover:border-slate-300'
            }`}
          >
            Received Invites (Coming Soon)
          </button>
        </div>

        {/* Sent Invites */}
        {activeTab === 'sent' && (
          <div>
            {sentInvites.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <p className="text-slate-600 mb-4">No invites sent yet</p>
                <button
                  onClick={() => navigate('/search-candidates')}
                  className="text-cyan-600 hover:underline font-semibold"
                >
                  Search candidates and send invites
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {sentInvites.map((invite, idx) => (
                  <div key={idx} className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <p className="text-lg font-bold text-slate-900">{invite.toName || 'Candidate'}</p>
                        <p className="text-sm text-slate-600 mt-1">
                          Job: {typeof invite.jobId === 'object' ? invite.jobId?.name || invite.jobId?._id || 'Unknown' : invite.jobId}
                        </p>
                      </div>
                      <span className="bg-cyan-100 text-cyan-800 px-4 py-2 rounded-full text-xs font-semibold">
                        Pending
                      </span>
                    </div>

                    <p className="text-slate-600 mb-4">
                      Sent on:{' '}
                      {invite.sentAt
                        ? new Date(invite.sentAt).toLocaleDateString()
                        : 'Unknown date'}
                    </p>

                    <div className="flex gap-2">
                      <button
                        onClick={() => handleRetractInvite(idx)}
                        className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 font-semibold text-sm flex items-center gap-2 transition"
                      >
                        <FiTrash2 size={16} /> Retract
                      </button>
                      <button
                        onClick={() => {
                          const cid = invite.candidateId || invite.to;
                          if (cid) {
                            navigate(`/recruiter/candidate/${cid}`, { state: { from: '/recruiter/invites' } });
                          } else {
                            navigate('/search-candidates');
                          }
                        }}
                        className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-semibold text-sm transition"
                      >
                        View Candidate
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Received Invites - Coming Soon */}
        {activeTab === 'received' && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-slate-600">Received invites feature coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default MyInvites;
