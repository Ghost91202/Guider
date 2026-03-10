import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AdminOverview.css';

const AdminOverview = () => {
  const [stats, setStats] = useState(null);
  const [analyticsData, setAnalyticsData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const token = localStorage.getItem('adminToken');

        const [overviewRes, detailedRes] = await Promise.all([
          axios.get('http://localhost:5000/api/admin/analytics/overview', {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get('http://localhost:5000/api/admin/analytics/detailed', {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);

        setStats(overviewRes.data.stats);
        setAnalyticsData(detailedRes.data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching analytics:', err);
        setError(err.response?.data?.message || 'Failed to fetch analytics');
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const StatCard = ({ icon, label, value, percentage }) => (
    <div className="stat-card">
      <div className="stat-icon">{icon}</div>
      <div className="stat-details">
        <div className="stat-label">{label}</div>
        <div className="stat-value">{value}</div>
        {percentage && <div className="stat-percentage">{percentage}%</div>}
      </div>
    </div>
  );

  if (loading) return <div className="loading-state">Loading dashboard data...</div>;

  return (
    <div className="admin-overview">
      <h2 className="overview-title">Dashboard Overview</h2>

      {/* Quick Stats */}
      <div className="stats-grid">
        <StatCard
          icon="👥"
          label="Total Users"
          value={stats?.totalUsers || 0}
        />
        <StatCard
          icon="💻"
          label="Coding Problems"
          value={stats?.totalProblems || 0}
        />
        <StatCard
          icon="❓"
          label="Interview Questions"
          value={stats?.totalQuestions || 0}
        />
        <StatCard
          icon="📤"
          label="Total Submissions"
          value={stats?.totalSubmissions || 0}
        />
        <StatCard
          icon="⭐"
          label="Active Users"
          value={stats?.activeUsers || 0}
          percentage={stats?.activeUsersPercentage}
        />
      </div>

      {/* Charts Section */}
      <div className="charts-section">
        <div className="chart-container">
          <h3>User Distribution</h3>
          <div className="chart-data">
            {analyticsData?.userStats?.map((stat) => (
              <div key={stat._id} className="chart-item">
                <span className="chart-label">{stat._id || 'Unknown'}</span>
                <div className="chart-bar">
                  <div
                    className="chart-bar-fill"
                    style={{
                      width: `${(stat.count / Math.max(...analyticsData.userStats.map(s => s.count))) * 100}%`
                    }}
                  ></div>
                </div>
                <span className="chart-value">{stat.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <h3>Problem Difficulty Distribution</h3>
          <div className="chart-data">
            {analyticsData?.problemStats?.map((stat) => (
              <div key={stat._id} className="chart-item">
                <span className="chart-label">{stat._id}</span>
                <div className="chart-bar">
                  <div
                    className="chart-bar-fill"
                    style={{
                      width: `${(stat.count / Math.max(...analyticsData.problemStats.map(s => s.count))) * 100}%`
                    }}
                  ></div>
                </div>
                <span className="chart-value">{stat.count}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="chart-container">
          <h3>Interview Questions by Category</h3>
          <div className="chart-data">
            {analyticsData?.questionStats?.map((stat) => (
              <div key={stat._id} className="chart-item">
                <span className="chart-label">{stat._id}</span>
                <div className="chart-bar">
                  <div
                    className="chart-bar-fill"
                    style={{
                      width: `${(stat.count / Math.max(...analyticsData.questionStats.map(s => s.count))) * 100}%`
                    }}
                  ></div>
                </div>
                <span className="chart-value">{stat.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Trend */}
      <div className="activity-section">
        <h3>Activity Trend (Last 30 Days)</h3>
        <div className="activity-chart">
          {analyticsData?.activityTrend?.map((item) => (
            <div key={item._id} className="activity-bar-item">
              <div className="activity-bar-label">{item._id}</div>
              <div className="activity-bar-container">
                <div className="activity-bar" style={{ height: `${Math.min(item.count * 5, 100)}px` }}></div>
              </div>
              <div className="activity-bar-value">{item.count}</div>
            </div>
          ))}
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}
    </div>
  );
};

export default AdminOverview;
