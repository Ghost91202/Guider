import React from 'react';
import { Link } from 'react-router-dom';
import { FiAlertCircle, FiArrowLeft, FiHome } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Unauthorized({ user, setUser }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar user={user} setUser={setUser} />

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-6 py-24">
          {/* Error Message */}
          <div className="text-center mb-12">
            <div className="inline-block mb-6">
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <FiAlertCircle className="text-5xl text-red-600 mx-auto" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 mb-4">Access Denied</h1>
            <p className="text-xl text-slate-600 mb-8">
              You don't have permission to access this page.
            </p>
            <p className="text-slate-600 mb-8">
              {user ? (
                <>
                  You are logged in as a <span className="font-semibold capitalize">{user.role}</span>.
                  <br />
                  This page requires a different user role.
                </>
              ) : (
                'Please log in to access this page.'
              )}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition font-medium"
            >
              <FiHome />
              Go to Homepage
            </Link>
            <button
              onClick={() => window.history.back()}
              className="flex items-center justify-center gap-2 px-6 py-3 border border-slate-200 text-slate-900 rounded-lg hover:bg-slate-50 transition font-medium"
            >
              <FiArrowLeft />
              Go Back
            </button>
          </div>

          {/* Info Box */}
          <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6 text-center">
            <h3 className="font-semibold text-slate-900 mb-2">Need Help?</h3>
            <p className="text-slate-600 mb-4">
              If you believe you should have access to this page, please contact our support team.
            </p>
            <Link
              to="/contact"
              className="text-cyan-600 hover:text-cyan-700 font-medium inline-block"
            >
              Contact Support →
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
