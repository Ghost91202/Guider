import React from 'react';
import './AdminSidebar.css';

const AdminSidebar = ({ activeSection, onSectionChange, adminRole, onLogout }) => {
  const menuItems = [
    {
      id: 'overview',
      label: 'Dashboard',
      icon: '📊',
      accessLevel: 'admin'
    },
    {
      id: 'problems',
      label: 'Coding Problems',
      icon: '💻',
      accessLevel: 'admin'
    },
    {
      id: 'questions',
      label: 'Interview Questions',
      icon: '❓',
      accessLevel: 'admin'
    },
    {
      id: 'users',
      label: 'Users',
      icon: '👥',
      accessLevel: 'admin'
    },
    {
      id: 'bulk-upload',
      label: 'Bulk Upload',
      icon: '📁',
      accessLevel: 'admin'
    },
    {
      id: 'logs',
      label: 'Admin Logs',
      icon: '📝',
      accessLevel: 'super_admin'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: '⚙️',
      accessLevel: 'super_admin'
    }
  ];

  const hasAccess = (accessLevel) => {
    if (accessLevel === 'admin') return ['admin', 'moderator', 'super_admin'].includes(adminRole);
    if (accessLevel === 'super_admin') return adminRole === 'super_admin';
    return true;
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-header">
        <div className="admin-logo">
          <span className="logo-icon">⚡</span>
          <span className="logo-text">Guider Admin</span>
        </div>
      </div>

      <nav className="admin-sidebar-nav">
        {menuItems.map((item) => (
          hasAccess(item.accessLevel) && (
            <button
              key={item.id}
              className={`sidebar-nav-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => onSectionChange(item.id)}
              title={item.label}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </button>
          )
        ))}
      </nav>

      <div className="admin-sidebar-footer">
        <button className="settings-btn" title="Admin Settings">
          <span className="icon">👤</span>
          <span>Profile</span>
        </button>
        <button className="logout-btn-sidebar" onClick={onLogout} title="Logout">
          <span className="icon">🚪</span>
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default AdminSidebar;
