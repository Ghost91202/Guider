// @ts-nocheck
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import CandidatePageWrapper from '../components/CandidatePageWrapper';

function CompanyPage() {
  const { companyId } = useParams();
  const [company, setCompany] = useState(null);
  const [jobs, setJobs] = useState([]);
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user') || '{}'));
  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!companyId) return;
    axios
      .get(`/api/companies/${companyId}`)
      .then(res => setCompany(res.data))
      .catch(err => {
        console.error('Failed to load company:', err.response?.data || err.message);
        alert('Failed to load company');
      });

    axios
      .get(`/api/jobs?company=${companyId}`)
      .then(res => setJobs(res.data.jobs || []))
      .catch(err => console.error('Failed to fetch jobs for company', err));
  }, [companyId]);

  const handleJoin = async () => {
    if (!company) return;
    try {
      const res = await axios.post(
        `/api/companies/${companyId}/join`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      // endpoint returns updated user
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      alert('You have joined this company');
    } catch (err) {
      console.error('Error joining company', err.response?.data || err.message);
      alert(err.response?.data?.message || 'Unable to join company');
    }
  };

  const joined =
    company &&
    ((user.company && String(user.company) === String(company._id)) ||
      (user.companyName && user.companyName === company.name));

  return (
    <CandidatePageWrapper pageTitle={company?.name || 'Company Details'}>
      {company ? (
        <div className="space-y-6">
          <h1 className="text-3xl font-bold mb-4">{company.name}</h1>
          {company.description && <p className="mb-4">{company.description}</p>}
          {company.website && (
            <p>
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-500 hover:underline"
              >
                {company.website}
              </a>
            </p>
          )}
          {company.location && (
            <p className="mb-4">
              <strong>Location:</strong> {company.location}
            </p>
          )}

          <button
            onClick={handleJoin}
            disabled={joined}
            className={`mb-6 px-4 py-2 rounded ${joined ? 'bg-slate-400 text-white' : 'bg-cyan-600 text-white hover:bg-cyan-700'}`}
          >
            {joined ? 'Joined' : 'Join Company'}
          </button>

          <h2 className="text-2xl font-semibold mb-2">Jobs at {company.name}</h2>
          {jobs.length === 0 ? (
            <div>No jobs listed.</div>
          ) : (
            <div className="space-y-3">
              {jobs.map(job => (
                <div
                  key={job._id}
                  className="p-4 bg-slate-50 rounded-lg border border-slate-200"
                >
                  <Link
                    to={`/job/${job._id}`}
                    className="font-semibold text-cyan-600 hover:underline"
                  >
                    {job.title}
                  </Link>
                  <p className="text-sm text-slate-600">{job.location}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div>Loading...</div>
      )}
    </CandidatePageWrapper>
  );
}

export default CompanyPage;
