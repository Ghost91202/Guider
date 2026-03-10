import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminLogs.css';

const AdminLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('adminToken');
      const params = new URLSearchParams({ page, limit });

      const response = await axios.get(
        `http://localhost:5000/api/admin/logs?${params}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setLogs(response.data.logs);
      setTotal(response.data.total);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching logs:', err);
      setError(err.response?.data?.message || 'Failed to fetch logs');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page, limit]);

  const getActionColor = (action) => {
    if (action.includes('DELETE')) return '#f56565';
    if (action.includes('CREATE')) return '#48bb78';
    if (action.includes('UPDATE')) return '#ed8936';
    return '#667eea';
  };

  const getActionIcon = (action) => {
    if (action.includes('DELETE')) return '🗑️';
    if (action.includes('CREATE')) return '✨';
    if (action.includes('UPDATE')) return '✏️';
    return '📝';
  };

  return (
    <div className="admin-logs-container">
      <div className="logs-header">
        <h2>Admin Action Logs</h2>
        <p>Audit trail of all administrative actions</p>
      </div>

      {loading ? (
        <div className="loading-message">Loading logs...</div>
      ) : error ? (
        <div className="error-notification">{error}</div>
      ) : logs.length === 0 ? (
        <div className="empty-message">No logs available</div>
      ) : (
        <>
          <div className="logs-timeline">
            {logs.map((log, index) => (
              <div key={index} className="log-entry">
                <div className="log-time">{new Date(log.timestamp).toLocaleString()}</div>
                <div className="log-content">
                  <div
                    className="log-action"
                    style={{ borderLeftColor: getActionColor(log.action) }}
                  >
                    <div className="action-header">
                      <span className="action-icon">{getActionIcon(log.action)}</span>
                      <span className="action-text">{log.action}</span>
                      <span className="action-admin">{log.administrator}</span>
                    </div>
                    <div className="action-details">
                      <div className="detail-item">
                        <span className="detail-label">Target:</span>
                        <span className="detail-value">{log.target}</span>
                      </div>
                      {log.details && Object.keys(log.details).length > 0 && (
                        <div className="detail-item">
                          <span className="detail-label">Details:</span>
                          <span className="detail-value">
                            {JSON.stringify(log.details)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination-container">
            <span>Showing logs (Page {page})</span>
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
    </div>
  );
};

export default AdminLogs;
