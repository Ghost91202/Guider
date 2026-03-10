import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './QuestionsManagement.css';

const QuestionsManagement = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    question: '',
    category: 'Technical Interview Questions',
    difficulty: 'Medium',
    sampleAnswer: '',
    company: 'General',
    keyPoints: '',
    tips: ''
  });

  const categories = [
    'Technical Interview Questions',
    'HR Interview Questions',
    'Behavioral Interview Questions',
    'System Design Questions',
    'Situational Questions'
  ];

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      const params = new URLSearchParams({
        page,
        limit,
        search,
        category,
        difficulty
      });

      const response = await axios.get(
        `http://localhost:5000/api/admin/questions?${params}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setQuestions(response.data.questions);
      setTotal(response.data.total);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching questions:', err);
      setError(err.response?.data?.message || 'Failed to fetch questions');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestions();
  }, [page, limit, search, category, difficulty]);

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('adminToken');
      const payload = {
        ...formData,
        keyPoints: formData.keyPoints ? formData.keyPoints.split('\n').filter(p => p.trim()) : [],
        tips: formData.tips ? formData.tips.split('\n').filter(t => t.trim()) : []
      };

      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/admin/questions/${editingId}`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        await axios.post(
          'http://localhost:5000/api/admin/questions',
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      setShowForm(false);
      setEditingId(null);
      setFormData({
        question: '',
        category: 'Technical Interview Questions',
        difficulty: 'Medium',
        sampleAnswer: '',
        company: 'General',
        keyPoints: '',
        tips: ''
      });
      fetchQuestions();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save question');
    }
  };

  const handleEdit = async (id) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get(
        `http://localhost:5000/api/admin/questions/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const q = response.data.question;
      setFormData({
        question: q.question,
        category: q.category,
        difficulty: q.difficulty || 'Medium',
        sampleAnswer: q.sampleAnswer,
        company: q.company || 'General',
        keyPoints: (q.keyPoints || []).join('\n'),
        tips: (q.tips || []).join('\n')
      });
      setEditingId(id);
      setShowForm(true);
    } catch (err) {
      setError('Failed to load question');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this question?')) {
      try {
        const token = localStorage.getItem('adminToken');
        await axios.delete(
          `http://localhost:5000/api/admin/questions/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchQuestions();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete question');
      }
    }
  };

  return (
    <div className="management-container">
      <div className="management-header">
        <h2>Interview Questions Management</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          + Add Question
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="form-container">
          <h3>{editingId ? 'Edit Question' : 'Create New Question'}</h3>
          <form onSubmit={handleCreateOrUpdate} className="admin-form">
            <div className="form-group">
              <label>Question *</label>
              <textarea
                value={formData.question}
                onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                required
                rows="3"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category *</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label>Difficulty</label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                >
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>

              <div className="form-group">
                <label>Company</label>
                <input
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Sample Answer *</label>
              <textarea
                value={formData.sampleAnswer}
                onChange={(e) => setFormData({ ...formData, sampleAnswer: e.target.value })}
                required
                rows="5"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Key Points (one per line)</label>
                <textarea
                  value={formData.keyPoints}
                  onChange={(e) => setFormData({ ...formData, keyPoints: e.target.value })}
                  rows="3"
                  placeholder="Point 1&#10;Point 2&#10;Point 3"
                />
              </div>

              <div className="form-group">
                <label>Tips (one per line)</label>
                <textarea
                  value={formData.tips}
                  onChange={(e) => setFormData({ ...formData, tips: e.target.value })}
                  rows="3"
                  placeholder="Tip 1&#10;Tip 2&#10;Tip 3"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-success">
                {editingId ? 'Update' : 'Create'} Question
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={() => {
                  setShowForm(false);
                  setEditingId(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Filters */}
      <div className="filters-container">
        <input
          type="text"
          placeholder="Search questions..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="filter-input"
        />
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            setPage(1);
          }}
          className="filter-select"
        >
          <option value="all">All Categories</option>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <select
          value={difficulty}
          onChange={(e) => {
            setDifficulty(e.target.value);
            setPage(1);
          }}
          className="filter-select"
        >
          <option value="all">All Difficulties</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="loading-message">Loading questions...</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Question</th>
                  <th>Category</th>
                  <th>Difficulty</th>
                  <th>Company</th>
                  <th>Attempts</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {questions.map((q) => (
                  <tr key={q._id}>
                    <td className="title-cell">{q.question}</td>
                    <td>{q.category}</td>
                    <td>
                      <span className={`difficulty-badge ${q.difficulty?.toLowerCase()}`}>
                        {q.difficulty}
                      </span>
                    </td>
                    <td>{q.company}</td>
                    <td>{q.attemptCount || 0}</td>
                    <td>{new Date(q.createdAt).toLocaleDateString()}</td>
                    <td className="actions-cell">
                      <button className="btn-edit" onClick={() => handleEdit(q._id)}>
                        Edit
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(q._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination-container">
            <span>Showing {questions.length} of {total} questions</span>
            <div className="pagination">
              <button disabled={page === 1} onClick={() => setPage(page - 1)}>
                Previous
              </button>
              <span className="page-info">Page {page}</span>
              <button disabled={page * limit >= total} onClick={() => setPage(page + 1)}>
                Next
              </button>
            </div>
          </div>
        </>
      )}

      {error && (
        <div className="error-notification">
          {error}
          <button onClick={() => setError(null)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default QuestionsManagement;
