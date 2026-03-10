import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../design-system';

export default function Header({ user }) {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-header border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-16">
        {/* Left: Logo */}
        <Link to="/" className="text-2xl font-bold text-primary font-heading tracking-tight">
          Guider
        </Link>
        {/* Center: Navigation */}
        <nav className="flex items-center gap-8">
          {user && (user.role === 'candidate' || user.role === 'jobseeker') && (
            <Link to="/candidate/jobs" className="text-secondary hover:text-primary font-medium transition">Browse Jobs</Link>
          )}
          {user && user.role === 'recruiter' && (
            <Link to="/recruiter" className="text-secondary hover:text-primary font-medium transition">Recruiter Dashboard</Link>
          )}
          {user && user.role === 'admin' && (
            <Link to="/admin/dashboard" className="text-secondary hover:text-primary font-medium transition">Admin</Link>
          )}
          <Link to="/companies-list" className="text-secondary hover:text-primary font-medium transition">Companies</Link>
          <Link to="/resources" className="text-secondary hover:text-primary font-medium transition">Resources</Link>
          <Link to="/roadmaps/advanced" className="text-secondary hover:text-primary font-medium transition">Advanced Roadmaps</Link>
        </nav>
        {/* Right: Auth & CTA */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              {(user.role === 'candidate' || user.role === 'jobseeker') && (
                <Link to="/candidate-dashboard" className="text-secondary hover:text-primary font-medium transition">Dashboard</Link>
              )}
              {user.role === 'recruiter' && (
                <Link to="/recruiter" className="text-secondary hover:text-primary font-medium transition">Recruiter Dashboard</Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin/dashboard" className="text-secondary hover:text-primary font-medium transition">Admin</Link>
              )}
              <Link to="/logout" className="text-secondary hover:text-primary font-medium transition">Logout</Link>
            </>
          ) : (
            <>
              <Link to="/login" className="text-secondary hover:text-primary font-medium transition">Login</Link>
              <Link to="/register">
                <Button variant="primary">Sign Up</Button>
              </Link>
            </>
          )}
          {(!user || user.role === 'recruiter') && (
            <Link to="/post-job">
              <Button variant="outline">Post Job</Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
