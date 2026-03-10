import React from 'react';
import { Navigate } from 'react-router-dom';

/**
 * ProtectedRoute - Protects routes that require authentication
 * Redirects unauthenticated users to login page
 * @param {Object} props
 * @param {Object|null} props.user - Current authenticated user or null
 * @param {React.ReactNode} props.children - Components to render if authorized
 * @param {string|null} [props.requiredRole=null] - Optional role requirement (e.g., "jobseeker", "recruiter")
 */
export default function ProtectedRoute({ user, children, requiredRole = null }) {
  // Check if user is authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Check if role is required and user has correct role
  // @ts-ignore - user object may have dynamic properties from API
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  // User is authenticated and has correct role
  return children;
}
