import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ProblemsManagement.css';

const ProblemsManagement = () => {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    difficulty: 'Medium',
    tags: '',
    timeLimit: 1,
    memoryLimit: 256
  });

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      const params = new URLSearchParams({
        page,
        limit,
        search,
        difficulty
      });

      const response = await axios.get(
        `http://localhost:5000/api/admin/problems?${params}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setProblems(response.data.problems);
      setTotal(response.data.total);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching problems:', err);
      setError(err.response?.data?.message || 'Failed to fetch problems');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, [page, limit, search, difficulty]);

  const handleCreateOrUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('adminToken');
      const payload = {
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(t => t)
      };

      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/admin/problems/${editingId}`,
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setError(null);
      } else {
        await axios.post(
          'http://localhost:5000/api/admin/problems',
          payload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      setShowForm(false);
      setEditingId(null);
      setFormData({
        title: '',
        description: '',
        difficulty: 'Medium',
        tags: '',
        timeLimit: 1,
        memoryLimit: 256
      });
      fetchProblems();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save problem');
    }
  };

  const handleEdit = async (id) => {
    try {
      const token = localStorage.getItem('adminToken');
      const response = await axios.get(
        `http://localhost:5000/api/admin/problems/${id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const problem = response.data.problem;
      setFormData({
        title: problem.title,
        description: problem.description,
        difficulty: problem.difficulty,
        tags: problem.tags?.join(', ') || '',
        timeLimit: problem.timeLimit,
        memoryLimit: problem.memoryLimit
      });
      setEditingId(id);
      setShowForm(true);
    } catch (err) {
      setError('Failed to load problem');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this problem?')) {
      try {
        const token = localStorage.getItem('adminToken');
        await axios.delete(
          `http://localhost:5000/api/admin/problems/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        fetchProblems();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete problem');
      }
    }
  };

  return (
    <div className="management-container">
      <div className="management-header">
        <h2>Coding Problems Management</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          + Add Problem
        </button>
      </div>

      {/* Form */}
      {showForm && (
        <div className="form-container">
          <h3>{editingId ? 'Edit Problem' : 'Create New Problem'}</h3>
          <form onSubmit={handleCreateOrUpdate} className="admin-form">
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </div>

            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows="5"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Difficulty *</label>
                <select
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                  required
                >
                  <option>Easy</option>
                  <option>Medium</option>
                  <option>Hard</option>
                </select>
              </div>

              <div className="form-group">
                <label>Tags</label>
                <input
                  type="text"
                  placeholder="Array, LinkedList, DP"
                  value={formData.tags}
                  onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Time Limit (sec)</label>
                <input
                  type="number"
                  min="1"
                  value={formData.timeLimit}
                  onChange={(e) => setFormData({ ...formData, timeLimit: parseInt(e.target.value) })}
                />
              </div>

              <div className="form-group">
                <label>Memory Limit (MB)</label>
                <input
                  type="number"
                  min="1"
                  value={formData.memoryLimit}
                  onChange={(e) => setFormData({ ...formData, memoryLimit: parseInt(e.target.value) })}
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-success">
                {editingId ? 'Update' : 'Create'} Problem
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
          placeholder="Search problems..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="filter-input"
        />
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
        <div className="loading-message">Loading problems...</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Difficulty</th>
                  <th>Tags</th>
                  <th>Submissions</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {problems.map((problem) => (
                  <tr key={problem._id}>
                    <td className="title-cell">{problem.title}</td>
                    <td>
                      <span className={`difficulty-badge ${problem.difficulty?.toLowerCase()}`}>
                        {problem.difficulty}
                      </span>
                    </td>
                    <td>{problem.tags?.join(', ') || '-'}</td>
                    <td>{problem.submissions || 0}</td>
                    <td>{new Date(problem.createdAt).toLocaleDateString()}</td>
                    <td className="actions-cell">
                      <button className="btn-edit" onClick={() => handleEdit(problem._id)}>
                        Edit
                      </button>
                      <button className="btn-delete" onClick={() => handleDelete(problem._id)}>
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
            <span>Showing {problems.length} of {total} problems</span>
            <div className="pagination">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </button>
              <span className="page-info">Page {page}</span>
              <button
                disabled={page * limit >= total}
                onClick={() => setPage(page + 1)}
              >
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

export default ProblemsManagement;
