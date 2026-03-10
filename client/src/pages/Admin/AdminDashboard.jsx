import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css';

// Components
import AdminSidebar from './components/AdminSidebar';
import AdminOverview from './components/AdminOverview';
import ProblemsManagement from './components/ProblemsManagement';
import QuestionsManagement from './components/QuestionsManagement';
import UsersManagement from './components/UsersManagement';
import BulkUpload from './components/BulkUpload';
import AdminLogs from './components/AdminLogs';

const AdminDashboard = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const token = localStorage.getItem('adminToken');
        if (!token) {
          navigate('/admin/login');
          return;
        }

        const response = await axios.get('http://localhost:5000/api/admin/me', {
          headers: { Authorization: `Bearer ${token}` }
        });

        setAdmin(response.data.admin);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching admin data:', err);
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
      }
    };

    fetchAdminData();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="admin-loading">
        <div className="spinner"></div>
        <p>Loading Admin Dashboard...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <AdminSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        adminRole={admin?.role}
        onLogout={handleLogout}
      />

      <div className="admin-main-content">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <div className="admin-header-right">
            <span className="admin-welcome">Welcome, {admin?.name}</span>
            <span className="admin-role">{admin?.role?.toUpperCase()}</span>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>

        <div className="admin-section-content">
          {activeSection === 'overview' && <AdminOverview />}
          {activeSection === 'problems' && <ProblemsManagement />}
          {activeSection === 'questions' && <QuestionsManagement />}
          {activeSection === 'users' && <UsersManagement />}
          {activeSection === 'bulk-upload' && <BulkUpload />}
          {admin?.role === 'super_admin' && activeSection === 'logs' && <AdminLogs />}
        </div>
      </div>

      {error && (
        <div className="admin-error-notification">
          {error}
          <button onClick={() => setError(null)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
