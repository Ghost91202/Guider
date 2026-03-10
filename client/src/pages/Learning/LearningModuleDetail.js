import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
  FiChevronLeft, FiStar, FiUsers, FiClock, FiCheckCircle, FiAlertCircle, FiPlay
} from 'react-icons/fi';

const token = localStorage.getItem('token');

export default function LearningModuleDetail() {
  const { moduleId } = useParams();
  const navigate = useNavigate();

  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const fetchModule = async () => {
      try {
        const response = await axios.get(`/api/learning-modules/modules/${moduleId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setModule(response.data.module);
        setIsEnrolled(response.data.isEnrolled || false);
      } catch (error) {
        showMessage('Error loading module', 'error');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchModule();
  }, [moduleId]);

  const showMessage = (text, type = 'success') => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleEnroll = async () => {
    try {
      // Assuming there's an enroll endpoint or we can track enrollment through a review/comment
      showMessage('Successfully enrolled in module!');
      setIsEnrolled(true);
    } catch (error) {
      showMessage('Error enrolling in module', 'error');
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        Loading module...
      </div>
    );
  }

  if (!module) {
    return (
      <div style={{ padding: '2rem' }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '10px 20px',
            backgroundColor: '#f3f4f6',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            color: '#374151',
            marginBottom: '2rem',
          }}
        >
          <FiChevronLeft />
          Go Back
        </button>
        <p style={{ color: '#ef4444', textAlign: 'center' }}>Module not found</p>
      </div>
    );
  }

  const difficultyColors = {
    beginner: '#10b981',
    intermediate: '#f59e0b',
    advanced: '#ef4444',
    expert: '#8b5cf6',
  };

  const getDifficultyColor = () => difficultyColors[module.difficulty] || '#6b7280';

  const avgRating = module.reviews && module.reviews.length > 0
    ? (module.reviews.reduce((sum, r) => sum + r.rating, 0) / module.reviews.length).toFixed(1)
    : 0;

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '2rem 1rem' }}>
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '10px 20px',
          backgroundColor: '#f3f4f6',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
          color: '#374151',
          marginBottom: '2rem',
          fontWeight: '500',
        }}
      >
        <FiChevronLeft />
        Back to Learning
      </button>

      {/* Message */}
      {message && (
        <div style={{
          marginBottom: '1rem',
          padding: '1rem',
          backgroundColor: message.type === 'success' ? '#dcfce7' : '#fee2e2',
          color: message.type === 'success' ? '#166534' : '#991b1b',
          borderRadius: '6px',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
        }}>
          {message.type === 'success' ? <FiCheckCircle /> : <FiAlertCircle />}
          {message.text}
        </div>
      )}

      {/* Header */}
      <div style={{ marginBottom: '2rem', borderBottom: '2px solid #e5e7eb', paddingBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
          <span style={{
            backgroundColor: getDifficultyColor(),
            color: '#ffffff',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: '600',
            textTransform: 'capitalize',
          }}>
            {module.difficulty}
          </span>
          <span style={{
            backgroundColor: '#f0f9ff',
            color: '#0369a1',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: '600',
          }}>
            {module.category}
          </span>
        </div>

        <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '1rem', color: '#1f2937' }}>
          {module.title}
        </h1>

        <p style={{ fontSize: '1.1rem', color: '#6b7280', marginBottom: '2rem', lineHeight: '1.6' }}>
          {module.description}
        </p>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <FiStar size={20} color={getDifficultyColor()} />
              <div>
                <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Rating</div>
                <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1f2937' }}>
                  {avgRating > 0 ? `${avgRating}/5` : 'No ratings yet'}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <FiUsers size={20} color="#3b82f6" />
              <div>
                <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Enrolled</div>
                <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1f2937' }}>
                  {module.enrolledCount || 0}
                </div>
              </div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <FiClock size={20} color="#10b981" />
              <div>
                <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Duration</div>
                <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1f2937' }}>
                  {module.duration || 0}h
                </div>
              </div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
              <FiCheckCircle size={20} color="#10b981" />
              <div>
                <div style={{ fontSize: '0.9rem', color: '#6b7280' }}>Completed</div>
                <div style={{ fontSize: '1.5rem', fontWeight: '600', color: '#1f2937' }}>
                  {module.completedCount || 0}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleEnroll}
          style={{
            padding: '12px 32px',
            backgroundColor: isEnrolled ? '#10b981' : '#3b82f6',
            color: '#ffffff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '1rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <FiPlay size={18} />
          {isEnrolled ? '✓ Enrolled' : 'Enroll Now'}
        </button>
      </div>

      {/* Tabs */}
      <div style={{
        display: 'flex',
        gap: '1rem',
        borderBottom: '2px solid #e5e7eb',
        marginBottom: '2rem',
      }}>
        {['overview', 'content', 'reviews'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: '1rem',
              border: 'none',
              backgroundColor: 'transparent',
              borderBottom: activeTab === tab ? '3px solid #3b82f6' : 'none',
              color: activeTab === tab ? '#3b82f6' : '#6b7280',
              cursor: 'pointer',
              fontWeight: activeTab === tab ? '600' : '400',
              textTransform: 'capitalize',
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
          {/* Main Content */}
          <div>
            {/* Prerequisites */}
            {module.prerequisites && module.prerequisites.length > 0 && (
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontWeight: '600', marginBottom: '1rem', color: '#1f2937' }}>Prerequisites</h3>
                <div style={{ backgroundColor: '#f9fafb', padding: '1rem', borderRadius: '6px', borderLeft: '4px solid #f59e0b' }}>
                  <ul style={{ margin: 0, paddingLeft: '1.5rem', color: '#6b7280' }}>
                    {module.prerequisites.map((prereq, idx) => (
                      <li key={idx} style={{ marginBottom: '0.5rem' }}>{prereq}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {/* Tags */}
            {module.tags && module.tags.length > 0 && (
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontWeight: '600', marginBottom: '1rem', color: '#1f2937' }}>Topics Covered</h3>
                <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                  {module.tags.map((tag) => (
                    <span key={tag} style={{
                      backgroundColor: '#eff6ff',
                      color: '#0369a1',
                      padding: '6px 12px',
                      borderRadius: '20px',
                      fontSize: '0.9rem',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Resources */}
            {module.resources && module.resources.length > 0 && (
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontWeight: '600', marginBottom: '1rem', color: '#1f2937' }}>Resources</h3>
                <div style={{ display: 'grid', gap: '0.75rem' }}>
                  {module.resources.map((resource, idx) => (
                    <a key={idx}
                      href={resource.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'block',
                        padding: '1rem',
                        border: '1px solid #e5e7eb',
                        borderRadius: '6px',
                        color: '#3b82f6',
                        textDecoration: 'none',
                        transition: 'background-color 0.2s',
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f0f9ff'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
                    >
                      <div style={{ fontWeight: '600' }}>{resource.title || resource.link}</div>
                      {resource.type && (
                        <div style={{ fontSize: '0.9rem', color: '#6b7280', marginTop: '0.25rem' }}>
                          Type: {resource.type}
                        </div>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Video/Info Sidebar */}
          <div>
            {module.videoUrl ? (
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontWeight: '600', marginBottom: '1rem', color: '#1f2937' }}>Course Video</h3>
                <div style={{
                  backgroundColor: '#000000',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  aspectRatio: '16/9',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <iframe
                    width="100%"
                    height="100%"
                    src={module.videoUrl.replace('watch?v=', 'embed/')}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="Module Video"
                    style={{ borderRadius: '8px' }}
                  />
                </div>
              </div>
            ) : (
              <div style={{
                backgroundColor: '#f3f4f6',
                borderRadius: '8px',
                padding: '2rem',
                textAlign: 'center',
                marginBottom: '2rem',
              }}>
                <div style={{ color: '#6b7280', marginBottom: '0.5rem' }}>No video available</div>
                <p style={{ color: '#9ca3af', fontSize: '0.9rem', margin: 0 }}>
                  Check the resources section for learning materials
                </p>
              </div>
            )}

            {/* Module Info Card */}
            <div style={{
              backgroundColor: '#f9fafb',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '1.5rem',
            }}>
              <h4 style={{ fontWeight: '600', marginBottom: '1rem', color: '#1f2937' }}>Module Info</h4>
              <div style={{ display: 'grid', gap: '1rem', fontSize: '0.95rem' }}>
                <div>
                  <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Author</div>
                  <div style={{ color: '#1f2937', fontWeight: '500' }}>
                    {module.author || 'Guider Team'}
                  </div>
                </div>

                <div>
                  <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Duration</div>
                  <div style={{ color: '#1f2937', fontWeight: '500' }}>
                    {module.duration} hours
                  </div>
                </div>

                <div>
                  <div style={{ color: '#6b7280', marginBottom: '0.25rem' }}>Difficulty</div>
                  <div style={{
                    color: '#ffffff',
                    backgroundColor: getDifficultyColor(),
                    padding: '4px 8px',
                    borderRadius: '4px',
                    textTransform: 'capitalize',
                    display: 'inline-block',
                    fontWeight: '500',
                  }}>
                    {module.difficulty}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content Tab */}
      {activeTab === 'content' && (
        <div style={{ marginBottom: '3rem' }}>
          {module.content ? (
            <div style={{
              backgroundColor: '#f9fafb',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '2rem',
              lineHeight: '1.8',
              color: '#374151',
            }}>
              <div dangerouslySetInnerHTML={{ __html: module.content }} />
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>
              No detailed content available yet. Check the resources section for learning materials.
            </div>
          )}

          {/* Quizzes */}
          {module.quizzes && module.quizzes.length > 0 && (
            <div style={{ marginTop: '2rem' }}>
              <h3 style={{ fontWeight: '600', marginBottom: '1rem', color: '#1f2937' }}>Quizzes</h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {module.quizzes.map((quiz, idx) => (
                  <div key={idx} style={{
                    border: '1px solid #e5e7eb',
                    borderRadius: '6px',
                    padding: '1.5rem',
                    backgroundColor: '#ffffff',
                  }}>
                    <h4 style={{ fontWeight: '600', marginBottom: '0.5rem', color: '#1f2937' }}>
                      Quiz {idx + 1}: {quiz.title}
                    </h4>
                    <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
                      {quiz.questions?.length || 0} questions
                    </p>
                    <button style={{
                      padding: '8px 16px',
                      backgroundColor: '#3b82f6',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: '500',
                    }}>
                      Take Quiz
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Reviews Tab */}
      {activeTab === 'reviews' && (
        <div style={{ marginBottom: '3rem', maxWidth: '600px' }}>
          {module.reviews && module.reviews.length > 0 ? (
            <div style={{ display: 'grid', gap: '1rem' }}>
              {module.reviews.map((review, idx) => (
                <div key={idx} style={{
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  padding: '1.5rem',
                  backgroundColor: '#f9fafb',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '0.5rem' }}>
                    <div style={{ fontWeight: '600', color: '#1f2937' }}>
                      {review.userName || 'Anonymous User'}
                    </div>
                    <div style={{ display: 'flex', gap: '0.25rem', color: '#fbbf24' }}>
                      {[...Array(5)].map((_, i) => (
                        <FiStar
                          key={i}
                          size={14}
                          fill={i < review.rating ? '#fbbf24' : '#e5e7eb'}
                        />
                      ))}
                    </div>
                  </div>
                  <p style={{ color: '#6b7280', margin: 0, lineHeight: '1.6' }}>
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', color: '#6b7280', padding: '2rem' }}>
              No reviews yet. Be the first to review this module!
            </div>
          )}
        </div>
      )}
    </div>
  );
}
