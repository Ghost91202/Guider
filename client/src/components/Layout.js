
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiHome, FiBriefcase, FiUser, FiLogOut, FiLinkedin, FiTwitter, FiGithub } from 'react-icons/fi';

export default function Layout({ user, setUser, children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen">
      
      <div className="flex flex-col flex-1 min-h-screen">
        <main className="flex-1">
          {children}
        </main>
        {/* Footer */}
        <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              {/* Brand */}
              <div>
                <div className="text-2xl font-bold text-white mb-4">Guider</div>
                <p className="text-sm mb-4">The modern job portal connecting talent with opportunity.</p>
                <div className="flex gap-4">
                  <a href="#" className="text-slate-400 hover:text-white transition">
                    <FiLinkedin className="text-xl" />
                  </a>
                  <a href="#" className="text-slate-400 hover:text-white transition">
                    <FiTwitter className="text-xl" />
                  </a>
                  <a href="#" className="text-slate-400 hover:text-white transition">
                    <FiGithub className="text-xl" />
                  </a>
                </div>
              </div>
              {/* Product */}
              <div>
                <h3 className="font-bold text-white mb-4">Product</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link to="/jobs" className="hover:text-white transition">
                      Browse Jobs
                    </Link>
                  </li>
                  <li>
                    <Link to="/companies-list" className="hover:text-white transition">
                      Companies
                    </Link>
                  </li>
                  {user && user.role !== 'recruiter' && (
                    <li>
                      <Link to="/candidate-dashboard" className="hover:text-white transition">
                        Candidate Dashboard
                      </Link>
                    </li>
                  )}
                  {user && user.role === 'recruiter' && (
                    <li>
                      <Link to="/recruiter" className="hover:text-white transition">
                        Recruiter Dashboard
                      </Link>
                    </li>
                  )}
                </ul>
              </div>
              {/* Resources */}
              <div>
                <h3 className="font-bold text-white mb-4">Resources</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link to="/career-tips" className="hover:text-white transition">
                      Career Tips
                    </Link>
                  </li>
                  <li>
                    <Link to="/resume-guide" className="hover:text-white transition">
                      Resume Guide
                    </Link>
                  </li>
                  <li>
                    <Link to="/interview-prep" className="hover:text-white transition">
                      Interview Prep
                    </Link>
                  </li>
                  <li>
                    <Link to="/salary-guide" className="hover:text-white transition">
                      Salary Guide
                    </Link>
                  </li>
                </ul>
              </div>
              {/* Company */}
              <div>
                <h3 className="font-bold text-white mb-4">Company</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <Link to="/about" className="hover:text-white transition">
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link to="/contact" className="hover:text-white transition">
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link to="/privacy" className="hover:text-white transition">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link to="/terms" className="hover:text-white transition">
                      Terms of Service
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-slate-800 pt-8">
              <div className="grid md:grid-cols-2 gap-4 text-sm text-center md:text-left">
                <p>&copy; 2026 Guider. All rights reserved.</p>
                <p>Making hiring and job search smarter for everyone.</p>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
