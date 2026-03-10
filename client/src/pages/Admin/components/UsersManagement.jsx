import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './UsersManagement.css';

const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [editingData, setEditingData] = useState({});

  const roles = ['jobseeker', 'recruiter', 'admin', 'moderator'];

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      const params = new URLSearchParams({
        page,
        limit,
        search,
        role: role !== 'all' ? role : undefined
      });

      const response = await axios.get(
        `http://localhost:5000/api/admin/users?${params}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setUsers(response.data.users);
      setTotal(response.data.total);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(err.response?.data?.message || 'Failed to fetch users');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, limit, search, role]);

  const handleUpdateUser = async (userId) => {
    try {
      const token = localStorage.getItem('adminToken');
      await axios.put(
        `http://localhost:5000/api/admin/users/${userId}`,
        editingData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setEditingId(null);
      fetchUsers();
      setError(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update user');
    }
  };

  const handleToggleStatus = async (userId, currentStatus) => {
    try {
      const token = localStorage.getItem('adminToken');
      await axios.patch(
        `http://localhost:5000/api/admin/users/${userId}/status`,
        { isActive: !currentStatus },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      fetchUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update user status');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const token = localStorage.getItem('adminToken');
        await axios.delete(
          `http://localhost:5000/api/admin/users/${userId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        fetchUsers();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete user');
      }
    }
  };

  return (
    <div className="management-container">
      <div className="management-header">
        <h2>Users Management</h2>
        <span className="total-users">Total: {total}</span>
      </div>

      {/* Filters */}
      <div className="filters-container">
        <input
          type="text"
          placeholder="Search users by name, email, or phone..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="filter-input"
        />
        <select
          value={role}
          onChange={(e) => {
            setRole(e.target.value);
            setPage(1);
          }}
          className="filter-select"
        >
          <option value="all">All Roles</option>
          {roles.map(r => <option key={r} value={r}>{r}</option>)}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="loading-message">Loading users...</div>
      ) : (
        <>
          <div className="table-responsive">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Created</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>
                    <td className="title-cell">{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>
                      {editingId === user._id ? (
                        <select
                          value={editingData.role || user.role}
                          onChange={(e) => setEditingData({ ...editingData, role: e.target.value })}
                        >
                          {roles.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                      ) : (
                        <span className={`role-badge ${user.role}`}>{user.role}</span>
                      )}
                    </td>
                    <td>
                      <span className={`status-badge ${user.isActive ? 'active' : 'inactive'}`}>
                        {user.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td className="actions-cell">
                      {editingId === user._id ? (
                        <>
                          <button
                            className="btn-success"
                            onClick={() => handleUpdateUser(user._id)}
                          >
                            Save
                          </button>
                          <button
                            className="btn-cancel"
                            onClick={() => setEditingId(null)}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn-edit"
                            onClick={() => {
                              setEditingId(user._id);
                              setEditingData({ role: user.role });
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className={user.isActive ? 'btn-ban' : 'btn-unban'}
                            onClick={() => handleToggleStatus(user._id, user.isActive)}
                            title={user.isActive ? 'Ban user' : 'Unban user'}
                          >
                            {user.isActive ? 'Ban' : 'Unban'}
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => handleDeleteUser(user._id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="pagination-container">
            <span>Showing {users.length} of {total} users</span>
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

export default UsersManagement;
