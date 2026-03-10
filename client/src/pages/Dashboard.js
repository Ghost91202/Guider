import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// this component simply reroutes legacy `/dashboard` path to the
// appropriate modern dashboard based on role.  it exists only for
// backward compatibility and will always redirect.
function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }

    if (user.role === 'recruiter') {
      navigate('/recruiter');
    } else {
      // jobseeker or default
      navigate('/candidate-dashboard');
    }
  }, [token, user.role]);

  return null;
}

export default Dashboard;
