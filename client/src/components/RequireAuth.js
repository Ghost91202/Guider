import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function RequireAuth({ children, allowedRoles }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Get auth values at render time
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const userRole = user.role;

  // Use a ref-like approach with useEffect to handle navigation once
  useEffect(() => {
    const isAuthorized = token && (!allowedRoles || allowedRoles.includes(userRole));

    if (!isAuthorized) {
      // Use replace to not add to history
      // Pass pathname instead of location object (location contains non-serializable properties)
      navigate('/login', { state: { from: location.pathname }, replace: true });
    }
  }, []); // Empty dependency array - run once on mount only

  // Get fresh auth check for render
  const token2 = localStorage.getItem('token');
  const user2 = JSON.parse(localStorage.getItem('user') || '{}');
  const isAuthorized2 = token2 && (!allowedRoles || allowedRoles.includes(user2.role));

  // If already navigating away, show nothing
  if (!isAuthorized2) {
    return null;
  }

  return children;
}

export default RequireAuth;
