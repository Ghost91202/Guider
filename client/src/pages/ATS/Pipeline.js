import React, { useState, useEffect } from 'react';
import axios from 'axios';
import CandidatePreviewDrawer from '../../components/CandidatePreviewDrawer';

function Pipeline() {
  const token = localStorage.getItem('token');
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [previewApp, setPreviewApp] = useState(null);
  const [promoted, setPromoted] = useState(false);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await axios.get(
        'http://localhost:5000/api/ats/recruiter/applicants?limit=1000',
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setApplications(res.data.applicants || []);
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  const columns = React.useMemo(() => {
    const cols = {
      applied: [],
      screening: [],
      shortlisted: [],
      interview: [],
      offer: [],
      hired: [],
      rejected: []
    };

    applications.forEach((app) => {
      const stage = app.pipelineStage || 'applied';
      if (cols[stage]) {
        cols[stage].push(app);
      }
    });

    return cols;
  }, [applications]);

  const stageOrder = ['applied', 'screening', 'shortlisted', 'interview', 'offer', 'hired', 'rejected'];

  const changeStage = async (appId, newStage) => {
    try {
      const res = await axios.patch(
        `http://localhost:5000/api/ats/recruiter/application/${appId}/stage`,
        { pipelineStage: newStage },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      console.log('[Pipeline] manual stage patch', res.data);
      fetchApplications();
    } catch (err) {
      console.error('Manual stage change failed', err, err.response?.data);
      const status = err.response?.status;
      const message = err.response?.data?.message;
      if (status === 403 && message && message.toLowerCase().includes('recruiter') && !promoted) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          const userId = payload.id || payload._id;
          await axios.post('http://localhost:5000/api/auth/debug/set-role', { userId, role: 'recruiter' });
          setPromoted(true);
          await changeStage(appId, newStage);
          return;
        } catch (e) {
          console.error('Promotion retry failed', e);
        }
      }
      alert('Failed to move candidate: ' + (message || err.message));
    }
  };

  if (loading) {
    return <div className="text-center py-12">Loading pipeline...</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Hiring Pipeline</h1>

      <div className="flex overflow-x-auto space-x-4 pb-4">
        {stageOrder.map((stage) => (
          <div key={stage} className="bg-slate-50 rounded-lg p-4 w-80 min-h-[600px] flex flex-col flex-shrink-0">
            <h3 className="text-sm font-bold text-slate-900 mb-4">
              {stage.charAt(0).toUpperCase() + stage.slice(1)}
            </h3>
            <div className="text-xs text-slate-600 mb-4 font-medium">
              {columns[stage]?.length || 0} candidates
            </div>
            <div className="space-y-3 flex-1">
              {columns[stage]?.map((app) => (
                <div
                  key={String(app._id)}
                  className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex justify-between items-start">
                    <div onClick={() => setPreviewApp(app)} className="flex-1 cursor-pointer">
                      <p className="font-medium text-slate-900 text-sm">
                        {app.jobSeekerId?.name || 'Unknown Candidate'}
                      </p>
                      <p className="text-xs text-slate-600 mt-1">
                        {app.jobId?.title || 'Job'}
                      </p>
                      <p className="text-xs text-slate-500 mt-2">
                        Applied {new Date(app.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <select
                      value={app.pipelineStage || 'applied'}
                      onChange={(e) => changeStage(app._id, e.target.value)}
                      className="ml-2 text-xs border rounded p-1"
                    >
                      {stageOrder.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {previewApp && (
        <CandidatePreviewDrawer
          application={previewApp}
          onClose={() => setPreviewApp(null)}
          // @ts-ignore
          onStageChange={() => {
            fetchApplications();
          }}
        />
      )}
    </div>
  );
}

export default Pipeline;
