import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { FiMapPin, FiBriefcase, FiDollarSign, FiTrendingUp, FiArrowRight, FiRefreshCw } from 'react-icons/fi';

const token = localStorage.getItem('token');

export default function RecommendedJobsDashboard() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [minScore, setMinScore] = useState(70);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

  // Fetch recommended jobs
  useEffect(() => {
    const fetchRecommendations = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `/api/job-matching/recommendations?page=${page}&limit=10&minScore=${minScore}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setJobs(response.data.recommendations);
        setTotal(response.data.pagination.total);
      } catch (error) {
        console.error('Error fetching recommendations:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [minScore, page]);

  const handleTriggerMatching = async () => {
    setRefreshing(true);
    try {
      const response = await axios.post(
        '/api/job-matching/trigger-matching',
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert(response.data.message);
      // Refresh recommendations
      setPage(1);
    } catch (error) {
      console.error('Error triggering matching:', error);
      alert('Error triggering job matching');
    } finally {
      setRefreshing(false);
    }
  };

  const getMatchColor = (score) => {
    if (score >= 90) return { bg: '#dcfce7', text: '#166534', label: 'Excellent Match' };
    if (score >= 80) return { bg: '#d1fae5', text: '#065f46', label: 'Great Match' };
    if (score >= 70) return { bg: '#fed7aa', text: '#92400e', label: 'Good Match' };
    return { bg: '#fee2e2', text: '#991b1b', label: 'Fair Match' };
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' }}>
            Recommended Jobs
          </h1>
          <p style={{ color: '#6b7280', fontSize: '1rem' }}>
            Personalized job matches based on your profile — {total} total
          </p>
        </div>

        <button
          onClick={handleTriggerMatching}
          disabled={refreshing}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 16px',
            backgroundColor: refreshing ? '#e5e7eb' : '#3b82f6',
            color: '#ffffff',
            border: 'none',
            borderRadius: '6px',
            cursor: refreshing ? 'not-allowed' : 'pointer',
            fontWeight: '600',
            transition: 'background-color 0.2s',
          }}
          onMouseEnter={(e) => !refreshing && (e.target.style.backgroundColor = '#2563eb')}
          onMouseLeave={(e) => !refreshing && (e.target.style.backgroundColor = '#3b82f6')}
        >
          <FiRefreshCw size={18} />
          {refreshing ? 'Matching...' : 'Refresh Matches'}
        </button>
      </div>

      {/* Min Score Filter */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        marginBottom: '2rem',
        padding: '1rem',
        backgroundColor: '#f3f4f6',
        borderRadius: '8px',
      }}>
        <label style={{ fontWeight: '600', color: '#1f2937' }}>
          Minimum Match Score:
        </label>
        <input
          type="range"
          min="0"
          max="100"
          step="5"
          value={minScore}
          onChange={(e) => {
            setMinScore(parseInt(e.target.value));
            setPage(1);
          }}
          style={{ width: '200px', cursor: 'pointer' }}
        />
        <span style={{
          padding: '6px 12px',
          backgroundColor: '#3b82f6',
          color: '#ffffff',
          borderRadius: '4px',
          fontWeight: '600',
          minWidth: '60px',
          textAlign: 'center',
        }}>
          {minScore}%
        </span>
      </div>

      {/* Jobs List */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <div style={{ fontSize: '1.2rem', color: '#6b7280' }}>Finding your perfect matches...</div>
        </div>
      ) : jobs.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '3rem',
          backgroundColor: '#f3f4f6',
          borderRadius: '8px',
        }}>
          <div style={{ fontSize: '1.2rem', color: '#6b7280', marginBottom: '1rem' }}>
            No jobs found matching your criteria
          </div>
          <p style={{ color: '#9ca3af' }}>
            Try lowering the minimum match score or update your profile
          </p>
        </div>
      ) : (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.5rem',
        }}>
          {jobs.map((recommendation) => {
            const matchColor = getMatchColor(recommendation.matchScore);

            return (
              <div key={recommendation.job.id}
                style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '1.5rem',
                  backgroundColor: '#ffffff',
                  transition: 'box-shadow 0.2s',
                  cursor: 'pointer',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 120px', gap: '1.5rem', alignItems: 'start' }}>
                  {/* Job Info */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'start', gap: '1rem', marginBottom: '1rem' }}>
                      <div>
                        <h3 style={{
                          fontSize: '1.3rem',
                          fontWeight: '700',
                          color: '#1f2937',
                          marginBottom: '0.25rem',
                        }}>
                          {recommendation.job.title}
                        </h3>
                        <p style={{ color: '#6b7280', fontSize: '0.95rem' }}>
                          {recommendation.job.company?.name}
                        </p>
                      </div>
                    </div>

                    {/* Job Details */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: '1rem',
                      marginBottom: '1rem',
                    }}>
                      {/* Location */}
                      {recommendation.job.location && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b7280' }}>
                          <FiMapPin size={16} />
                          <span>{recommendation.job.location.join(', ').slice(0, 30)}</span>
                        </div>
                      )}

                      {/* Job Type */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b7280' }}>
                        <FiBriefcase size={16} />
                        <span style={{ textTransform: 'capitalize' }}>
                          {recommendation.job.jobType}
                        </span>
                      </div>

                      {/* Salary */}
                      {recommendation.job.salaryRange && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b7280' }}>
                          <FiDollarSign size={16} />
                          <span>
                            ${recommendation.job.salaryRange.min}k - ${recommendation.job.salaryRange.max}k
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Match Breakdown */}
                    <div style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(5, 1fr)',
                      gap: '0.5rem',
                      fontSize: '0.85rem',
                    }}>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ color: '#6b7280', marginBottom: '4px' }}>Skills</div>
                        <div style={{ fontWeight: '700', color: '#1f2937' }}>
                          {recommendation.matchDetails.skillsMatch}%
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ color: '#6b7280', marginBottom: '4px' }}>Experience</div>
                        <div style={{ fontWeight: '700', color: '#1f2937' }}>
                          {recommendation.matchDetails.experienceMatch}%
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ color: '#6b7280', marginBottom: '4px' }}>Location</div>
                        <div style={{ fontWeight: '700', color: '#1f2937' }}>
                          {recommendation.matchDetails.locationMatch}%
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ color: '#6b7280', marginBottom: '4px' }}>Salary</div>
                        <div style={{ fontWeight: '700', color: '#1f2937' }}>
                          {recommendation.matchDetails.salaryMatch}%
                        </div>
                      </div>
                      <div style={{ textAlign: 'center' }}>
                        <div style={{ color: '#6b7280', marginBottom: '4px' }}>Type</div>
                        <div style={{ fontWeight: '700', color: '#1f2937' }}>
                          {recommendation.matchDetails.jobTypeMatch}%
                        </div>
                      </div>
                    </div>

                    {/* Matched Skills */}
                    {recommendation.matchDetails.matchedSkills.length > 0 && (
                      <div style={{ marginTop: '1rem' }}>
                        <p style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '0.5rem' }}>
                          Matched skills:
                        </p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                          {recommendation.matchDetails.matchedSkills.slice(0, 5).map((skill) => (
                            <span key={skill}
                              style={{
                                backgroundColor: '#d1fae5',
                                color: '#065f46',
                                padding: '4px 8px',
                                borderRadius: '4px',
                                fontSize: '0.8rem',
                                fontWeight: '500',
                              }}
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Match Score */}
                  <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '1rem',
                  }}>
                    <div style={{
                      width: '120px',
                      height: '120px',
                      borderRadius: '50%',
                      backgroundColor: matchColor.bg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexDirection: 'column',
                    }}>
                      <div style={{
                        fontSize: '2rem',
                        fontWeight: '700',
                        color: matchColor.text,
                      }}>
                        {recommendation.matchScore}%
                      </div>
                      <div style={{
                        fontSize: '0.75rem',
                        color: matchColor.text,
                        textAlign: 'center',
                        marginTop: '4px',
                      }}>
                        {getMatchColor(recommendation.matchScore).label}
                      </div>
                    </div>

                    <button
                      onClick={() => navigate(`/jobs/${recommendation.job.id}`)}
                      style={{
                        width: '100%',
                        padding: '8px 12px',
                        backgroundColor: '#3b82f6',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '6px',
                        cursor: 'pointer',
                        fontWeight: '600',
                        fontSize: '0.9rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        transition: 'background-color 0.2s',
                      }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = '#2563eb'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = '#3b82f6'}
                    >
                      View
                      <FiArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Pagination */}
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '0.5rem',
            marginTop: '2rem',
          }}>
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              style={{
                padding: '8px 12px',
                backgroundColor: page === 1 ? '#e5e7eb' : '#3b82f6',
                color: page === 1 ? '#9ca3af' : '#ffffff',
                border: 'none',
                borderRadius: '4px',
                cursor: page === 1 ? 'not-allowed' : 'pointer',
              }}
            >
              Previous
            </button>
            <span style={{ padding: '8px 12px', color: '#6b7280' }}>
              Page {page}
            </span>
            <button
              onClick={() => setPage(page + 1)}
              style={{
                padding: '8px 12px',
                backgroundColor: '#3b82f6',
                color: '#ffffff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
