

import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../design-system';

/**
 * @param {{ user: { role: string, [key: string]: any } }} props
 */
export default function Sidebar({ user }) {
  const location = useLocation();
  if (!user) return null;

  /** @type {{ name: string, path: string }[]} */
  let navItems = [];
  if (user.role === 'candidate' || user.role === 'jobseeker') {
    navItems = [
      { name: 'Dashboard', path: '/candidate-dashboard' },
      { name: 'Jobs', path: '/candidate/jobs' },
      { name: 'Applications', path: '/applications' },
      { name: 'Saved Jobs', path: '/saved-jobs' },
      { name: 'Messages', path: '/messages' },
      { name: 'Settings', path: '/settings' },
    ];
  } else if (user.role === 'recruiter') {
    navItems = [
      { name: 'Recruiter Dashboard', path: '/recruiter' },
      { name: 'My Jobs', path: '/recruiter/jobs' },
      { name: 'Candidates', path: '/recruiter/candidates' },
      { name: 'Invites', path: '/ats/invites' },
      { name: 'Saved Candidates', path: '/ats/saved-candidates' },
      { name: 'Settings', path: '/settings' },
    ];
  } else if (user.role === 'admin') {
    navItems = [
      { name: 'Admin Dashboard', path: '/admin/dashboard' },
      { name: 'User Management', path: '/admin/users' },
      { name: 'Company Management', path: '/admin/companies' },
      { name: 'Settings', path: '/settings' },
    ];
  }

  return (
   <div></div>
  );
}
