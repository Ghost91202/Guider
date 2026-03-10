import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiChevronDown, FiLogOut } from 'react-icons/fi';

export default function Navbar({ user = null, setUser = () => {} }) {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [desktopDropdown, setDesktopDropdown] = useState(null);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
    setIsOpen(false);
  };

  const handleNavigate = (path) => {
    navigate(path);
    setIsOpen(false);
    setDesktopDropdown(null);
  };

  // Dashboard options
  const dashboardOptions = [
    { label: 'Learning Dashboard', path: '/learning' },
    { label: 'Job Dashboard', path: '/choose-dashboard' },
  ];

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: '#ffffff',
      borderBottom: '1px solid #e5e7eb',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1rem' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '64px'
        }}>
          {/* Logo */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            style={{ textDecoration: 'none' }}
          >
            <span style={{
              fontSize: '24px',
              fontWeight: 'bold',
              color: '#1e40af',
              cursor: 'pointer'
            }}>
              Guider
            </span>
          </Link>

          {/* Desktop Navigation - Only show on screens >= 768px */}
          {!isMobile && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            {/* Home */}
            <Link
              to="/"
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#1f2937',
                backgroundColor: 'transparent',
                textDecoration: 'none',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              Home
            </Link>

            {/* Browse Jobs */}
            <Link
              to="/candidate/jobs"
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#1f2937',
                backgroundColor: 'transparent',
                textDecoration: 'none',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              Browse Jobs
            </Link>

            {/* Companies */}
            <Link
              to="/companies-list"
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#1f2937',
                backgroundColor: 'transparent',
                textDecoration: 'none',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              Companies
            </Link>

            {/* Resources */}
            <Link
              to="/resources"
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#1f2937',
                backgroundColor: 'transparent',
                textDecoration: 'none',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              Resources
            </Link>

            {/* About */}
            <Link
              to="/about"
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#1f2937',
                backgroundColor: 'transparent',
                textDecoration: 'none',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              About
            </Link>

            {/* Contact */}
            <Link
              to="/contact"
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: '600',
                color: '#1f2937',
                backgroundColor: 'transparent',
                textDecoration: 'none',
                transition: 'background-color 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              Contact
            </Link>

            {/* Post Job (for recruiters) */}
            {user && user.role === 'recruiter' && (
              <Link
                to="/recruiter"
                style={{
                  padding: '8px 16px',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#ffffff',
                  backgroundColor: '#3b82f6',
                  textDecoration: 'none',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#2563eb'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#3b82f6'}
              >
                Post Job
              </Link>
            )}
          </div>
          )}

          {/* Right Side - Auth & Recent Items */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            justifyContent: 'flex-end',
            flex: 1
          }}>
            {/* Desktop Auth Section - Only show on screens >= 768px */}
            {!isMobile && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px'
              }}>
              {user ? (
                <>
                  {/* Dashboards Dropdown */}
                  <div
                    style={{ position: 'relative' }}
                    onMouseEnter={() => setDesktopDropdown('dashboards')}
                    onMouseLeave={() => setDesktopDropdown(null)}
                  >
                    <button
                      style={{
                        padding: '8px 16px',
                        borderRadius: '6px',
                        fontSize: '14px',
                        fontWeight: '600',
                        color: '#1f2937',
                        backgroundColor: '#f3f4f6',
                        border: 'none',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '4px',
                        transition: 'background-color 0.2s'
                      }}
                      onMouseEnter={(e) => e.target.style.backgroundColor = '#e5e7eb'}
                      onMouseLeave={(e) => e.target.style.backgroundColor = '#f3f4f6'}
                    >
                      Dashboards
                      <FiChevronDown size={16} />
                    </button>
                    {desktopDropdown === 'dashboards' && (
                      <div
                        style={{
                          position: 'absolute',
                          top: '100%',
                          right: 0,
                          marginTop: '4px',
                          width: '220px',
                          backgroundColor: '#ffffff',
                          border: '2px solid #d1d5db',
                          borderRadius: '8px',
                          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                          zIndex: 1000
                        }}
                      >
                        {dashboardOptions.map((option, idx) => (
                          <button
                            key={option.path}
                            onClick={() => handleNavigate(option.path)}
                            style={{
                              width: '100%',
                              padding: '12px 16px',
                              fontSize: '14px',
                              color: '#374151',
                              backgroundColor: 'transparent',
                              border: 'none',
                              cursor: 'pointer',
                              textAlign: 'left',
                              borderTopLeftRadius: idx === 0 ? '6px' : '0',
                              borderTopRightRadius: idx === 0 ? '6px' : '0',
                              borderBottomLeftRadius: idx === dashboardOptions.length - 1 ? '6px' : '0',
                              borderBottomRightRadius: idx === dashboardOptions.length - 1 ? '6px' : '0',
                              transition: 'background-color 0.2s'
                            }}
                            onMouseEnter={(e) => {
                              e.target.style.backgroundColor = '#eff6ff';
                              e.target.style.color = '#1d4ed8';
                            }}
                            onMouseLeave={(e) => {
                              e.target.style.backgroundColor = 'transparent';
                              e.target.style.color = '#374151';
                            }}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Logout Button */}
                  <button
                    onClick={handleLogout}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#dc2626',
                      backgroundColor: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.backgroundColor = '#fee2e2';
                      e.target.style.color = '#991b1b';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.backgroundColor = 'transparent';
                      e.target.style.color = '#dc2626';
                    }}
                  >
                    <FiLogOut size={16} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  {/* Login Button */}
                  <Link
                    to="/login"
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#1f2937',
                      backgroundColor: 'transparent',
                      textDecoration: 'none',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#f3f4f6'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                  >
                    Login
                  </Link>

                  {/* Sign Up Button */}
                  <Link
                    to="/register"
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      fontSize: '14px',
                      fontWeight: '600',
                      color: '#ffffff',
                      backgroundColor: '#3b82f6',
                      textDecoration: 'none',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#2563eb'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = '#3b82f6'}
                  >
                    Sign Up
                  </Link>
                </>
              )}
              </div>
            )}
            {/* Mobile menu button - Only show on screens < 768px */}
            {isMobile && (
              <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '8px',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: 'transparent',
                  cursor: 'pointer'
                }}
              >
                {isOpen ? (
                  <FiX size={24} color="#1f2937" />
                ) : (
                  <FiMenu size={24} color="#1f2937" />
                )}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && isMobile && (
        <div style={{
          borderTop: '1px solid #e5e7eb',
          backgroundColor: '#ffffff',
          padding: '12px 1rem'
        }}>
          {/* Home */}
          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            style={{
              display: 'block',
              padding: '10px 0',
              fontSize: '14px',
              fontWeight: '600',
              color: '#1f2937',
              textDecoration: 'none'
            }}
          >
            Home
          </Link>

          {/* Browse Jobs */}
          <Link
            to="/candidate/jobs"
            onClick={() => setIsOpen(false)}
            style={{
              display: 'block',
              padding: '10px 0',
              fontSize: '14px',
              fontWeight: '600',
              color: '#1f2937',
              textDecoration: 'none'
            }}
          >
            Browse Jobs
          </Link>

          {/* Companies */}
          <Link
            to="/companies-list"
            onClick={() => setIsOpen(false)}
            style={{
              display: 'block',
              padding: '10px 0',
              fontSize: '14px',
              fontWeight: '600',
              color: '#1f2937',
              textDecoration: 'none'
            }}
          >
            Companies
          </Link>

          {/* Resources */}
          <Link
            to="/resources"
            onClick={() => setIsOpen(false)}
            style={{
              display: 'block',
              padding: '10px 0',
              fontSize: '14px',
              fontWeight: '600',
              color: '#1f2937',
              textDecoration: 'none'
            }}
          >
            Resources
          </Link>

          {/* About */}
          <Link
            to="/about"
            onClick={() => setIsOpen(false)}
            style={{
              display: 'block',
              padding: '10px 0',
              fontSize: '14px',
              fontWeight: '600',
              color: '#1f2937',
              textDecoration: 'none'
            }}
          >
            About
          </Link>

          {/* Contact */}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            style={{
              display: 'block',
              padding: '10px 0',
              fontSize: '14px',
              fontWeight: '600',
              color: '#1f2937',
              textDecoration: 'none'
            }}
          >
            Contact
          </Link>

          {user && user.role === 'recruiter' && (
            <>
              {/* Post Job */}
              <Link
                to="/recruiter"
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'block',
                  padding: '10px 0',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#ffffff',
                  backgroundColor: '#3b82f6',
                  borderRadius: '6px',
                  paddingLeft: '12px',
                  textDecoration: 'none',
                  marginTop: '8px'
                }}
              >
                Post Job
              </Link>
            </>
          )}

          {user && (
            <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '12px', marginTop: '12px' }}>
              {/* Dashboards */}
              <div style={{ marginBottom: '12px' }}>
                <div style={{
                  padding: '10px 0',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#1f2937'
                }}>
                  Dashboards
                </div>
                <div style={{ paddingLeft: '16px' }}>
                  {dashboardOptions.map((option) => (
                    <button
                      key={option.path}
                      onClick={() => handleNavigate(option.path)}
                      style={{
                        width: '100%',
                        textAlign: 'left',
                        padding: '8px 0',
                        fontSize: '13px',
                        color: '#4b5563',
                        backgroundColor: 'transparent',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Logout */}
              <button
                onClick={handleLogout}
                style={{
                  width: '100%',
                  padding: '10px',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#dc2626',
                  backgroundColor: '#fee2e2',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '4px'
                }}
              >
                <FiLogOut size={16} />
                Logout
              </button>
            </div>
          )}

          {!user && (
            <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: '12px', marginTop: '12px' }}>
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'block',
                  padding: '10px',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#1f2937',
                  backgroundColor: '#f3f4f6',
                  textDecoration: 'none',
                  textAlign: 'center',
                  borderRadius: '6px',
                  marginBottom: '8px'
                }}
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'block',
                  padding: '10px',
                  fontSize: '14px',
                  fontWeight: '600',
                  color: '#ffffff',
                  backgroundColor: '#3b82f6',
                  textDecoration: 'none',
                  textAlign: 'center',
                  borderRadius: '6px'
                }}
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
