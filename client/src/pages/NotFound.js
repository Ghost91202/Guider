import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiArrowLeft, FiHome, FiBriefcase, FiSearch, FiHeadphones } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function NotFound({ user, setUser }) {
  const location = useLocation();
  const [suggestions, setSuggestions] = useState([]);

  // List of valid routes for suggestions
  const validRoutes = [
    { path: '/', label: 'Home', icon: FiHome },
    { path: '/jobs', label: 'Browse Jobs', icon: FiBriefcase },
    { path: '/companies-list', label: 'Companies', icon: FiBriefcase },
    { path: '/resources', label: 'Resources', icon: FiSearch },
    { path: '/career-tips', label: 'Career Tips', icon: FiSearch },
    { path: '/resume-guide', label: 'Resume Guide', icon: FiSearch },
    { path: '/interview-prep', label: 'Interview Prep', icon: FiSearch },
    { path: '/salary-guide', label: 'Salary Guide', icon: FiSearch },
    { path: '/about', label: 'About Us', icon: FiHeadphones },
    { path: '/contact', label: 'Contact', icon: FiHeadphones },
  ];

  useEffect(() => {
    // Simple fuzzy matching for suggested routes
    const pathSegments = location.pathname.split('/').filter(Boolean);
    const matched = validRoutes.filter((route) => {
      const routeSegments = route.path.split('/').filter(Boolean);
      return routeSegments.some((seg) =>
        pathSegments.some((pSeg) => pSeg.includes(seg) || seg.includes(pSeg))
      );
    });

    setSuggestions(matched.length > 0 ? matched.slice(0, 3) : validRoutes.slice(0, 4));
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar user={user} setUser={setUser} />

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-6 py-24">
          {/* Error Code & Message */}
          <div className="text-center mb-16">
            <div className="inline-block mb-6">
              <div className="text-8xl font-bold text-slate-200 mb-4">404</div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Page Not Found</h1>
            <p className="text-xl text-slate-600 mb-8">
              Sorry, we couldn't find what you're looking for. Let's get you back on track.
            </p>
            <p className="text-slate-500 text-sm mb-8">
              <code className="bg-slate-100 px-3 py-1 rounded text-slate-700">{location.pathname}</code>
            </p>
          </div>

          {/* Quick Actions */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-8 mb-16">
            <h2 className="text-lg font-semibold text-slate-900 mb-6">What would you like to do?</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <Link
                to="/"
                className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-lg hover:border-slate-400 hover:shadow-md transition"
              >
                <FiHome className="text-2xl text-slate-600" />
                <div className="text-left">
                  <div className="font-semibold text-slate-900">Go Home</div>
                  <div className="text-sm text-slate-600">Return to the homepage</div>
                </div>
              </Link>

              <Link
                to="/jobs"
                className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-lg hover:border-slate-400 hover:shadow-md transition"
              >
                <FiBriefcase className="text-2xl text-slate-600" />
                <div className="text-left">
                  <div className="font-semibold text-slate-900">Browse Jobs</div>
                  <div className="text-sm text-slate-600">Explore job opportunities</div>
                </div>
              </Link>

              <Link
                to="/contact"
                className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-lg hover:border-slate-400 hover:shadow-md transition"
              >
                <FiHeadphones className="text-2xl text-slate-600" />
                <div className="text-left">
                  <div className="font-semibold text-slate-900">Contact Support</div>
                  <div className="text-sm text-slate-600">Get help from our team</div>
                </div>
              </Link>

              <Link
                to="/resources"
                className="flex items-center gap-3 p-4 bg-white border border-slate-200 rounded-lg hover:border-slate-400 hover:shadow-md transition"
              >
                <FiSearch className="text-2xl text-slate-600" />
                <div className="text-left">
                  <div className="font-semibold text-slate-900">Explore Resources</div>
                  <div className="text-sm text-slate-600">Learn career tips & guides</div>
                </div>
              </Link>
            </div>
          </div>

          {/* Suggested Pages */}
          {suggestions.length > 0 && (
            <div className="mb-16">
              <h2 className="text-lg font-semibold text-slate-900 mb-6">You might be looking for:</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {suggestions.map((route) => {
                  const Icon = route.icon;
                  return (
                    <Link
                      key={route.path}
                      to={route.path}
                      className="p-6 bg-white border border-slate-200 rounded-lg text-center hover:border-slate-400 hover:shadow-md transition"
                    >
                      <Icon className="text-3xl text-slate-600 mx-auto mb-3" />
                      <div className="font-semibold text-slate-900">{route.label}</div>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Search Box */}
          <div className="bg-white border border-slate-200 rounded-lg p-8 text-center">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">Can't find what you need?</h2>
            <p className="text-slate-600 mb-6">
              Try searching for jobs or companies, or browse our resource library.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to="/jobs?search="
                className="flex-1 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition font-medium"
              >
                Search Jobs
              </Link>
              <Link
                to="/companies-list"
                className="flex-1 px-6 py-3 border border-slate-200 text-slate-900 rounded-lg hover:bg-slate-50 transition font-medium"
              >
                Browse Companies
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
