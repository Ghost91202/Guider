import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiBriefcase, FiBook, FiArrowRight } from 'react-icons/fi';

function DashboardSelection({ user }) {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect if not authenticated
    if (!user || !user._id) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user || !user._id) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
      {/* Container */}
      <div className="w-full max-w-5xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-3">Welcome, {user.name || 'User'}</h1>
          <p className="text-lg text-slate-600">Choose how you want to use Guider today</p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Job Dashboard Card */}
          <div className="group bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition">
            <div className="h-2 bg-gradient-to-r from-blue-500 to-blue-600"></div>
            <div className="p-8">
              {/* Icon */}
              <div className="mb-6 inline-flex p-4 rounded-lg bg-cyan-100">
                <FiBriefcase className="text-cyan-600" size={40} />
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Job Dashboard</h2>

              {/* Description */}
              <p className="text-slate-600 mb-6 leading-relaxed">
                Manage your job search, track applications, browse opportunities, and connect with recruiters. Perfect for job hunting and career exploration.
              </p>

              {/* Features */}
              <div className="space-y-2 mb-8">
                <div className="flex items-center text-sm text-slate-600">
                  <span className="text-cyan-600 mr-2">✓</span>
                  Browse and apply for jobs
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <span className="text-cyan-600 mr-2">✓</span>
                  Track applications
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <span className="text-cyan-600 mr-2">✓</span>
                  Save favorite jobs
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <span className="text-cyan-600 mr-2">✓</span>
                  Receive recruiter invitations
                </div>
              </div>

              {/* Button */}
              <button
                onClick={() => navigate('/job-dashboard')}
                className="w-full bg-cyan-600 hover:bg-cyan-700 text-white font-semibold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2 group"
              >
                Open Dashboard
                <FiArrowRight className="group-hover:translate-x-1 transition" />
              </button>
            </div>
          </div>

          {/* Learning Dashboard Card */}
          <div className="group bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden hover:shadow-xl transition">
            <div className="h-2 bg-gradient-to-r from-purple-500 to-purple-600"></div>
            <div className="p-8">
              {/* Icon */}
              <div className="mb-6 inline-flex p-4 rounded-lg bg-purple-100">
                <FiBook className="text-purple-600" size={40} />
              </div>

              {/* Title */}
              <h2 className="text-2xl font-bold text-slate-900 mb-3">Learning Dashboard</h2>

              {/* Description */}
              <p className="text-slate-600 mb-6 leading-relaxed">
                Prepare for interviews, practice coding, improve your skills, and track your progress. Build confidence for your next opportunity.
              </p>

              {/* Features */}
              <div className="space-y-2 mb-8">
                <div className="flex items-center text-sm text-slate-600">
                  <span className="text-purple-600 mr-2">✓</span>
                  Interview preparation
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <span className="text-purple-600 mr-2">✓</span>
                  Coding practice
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <span className="text-purple-600 mr-2">✓</span>
                  Learning roadmaps
                </div>
                <div className="flex items-center text-sm text-slate-600">
                  <span className="text-purple-600 mr-2">✓</span>
                  Track progress & analytics
                </div>
              </div>

              {/* Button */}
              <button
                onClick={() => navigate('/learning-dashboard')}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-4 rounded-lg transition flex items-center justify-center gap-2 group"
              >
                Open Dashboard
                <FiArrowRight className="group-hover:translate-x-1 transition" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 text-sm">You can switch between dashboards anytime from the top navigation</p>
        </div>
      </div>
    </div>
  );
}

export default DashboardSelection;
