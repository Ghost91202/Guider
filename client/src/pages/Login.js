import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FaGoogle, FaGithub, FaLinkedin } from 'react-icons/fa';

function Login({ setUser }) {
  const navigate = useNavigate();
  // Redirect if already logged in (conditional rendering)
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  if (user && user.role) {
    if (user.role === 'recruiter' && window.location.pathname !== '/recruiter') {
      return <Navigate to="/recruiter" replace />;
    } else if (user.role === 'admin' && window.location.pathname !== '/admin/dashboard') {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (user.role !== 'recruiter' && user.role !== 'admin' && window.location.pathname !== '/candidate-dashboard') {
      return <Navigate to="/candidate-dashboard" replace />;
    }
  }
  const [step, setStep] = useState('credentials'); // 'credentials' or 'mfa'
  const [formData, setFormData] = useState({ emailOrPhone: '', password: '' });
  const [mfaCode, setMfaCode] = useState('');
  const [userId, setUserId] = useState(null);
  const [errors, setErrors] = useState({});
  const [oauthLoading, setOauthLoading] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({...formData,[e.target.name]:e.target.value});
    setErrors({...errors, [e.target.name]: ''});
  };

  const handleMFACodeChange = (e) => {
    setMfaCode(e.target.value);
    setErrors({...errors, mfaCode: ''});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.emailOrPhone.trim()) newErrors.emailOrPhone = 'Email or phone required';
    if (!formData.password) newErrors.password = 'Password required';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', {
        emailOrPhone: formData.emailOrPhone,
        password: formData.password
      });

      if (res.data.requiresMFA) {
        // MFA is enabled for this user
        setUserId(res.data.userId);
        setStep('mfa');
      } else {
        // No MFA, proceed to dashboard
        localStorage.setItem('token', res.data.token);
        localStorage.setItem('user', JSON.stringify(res.data.user));
        setUser(res.data.user);
        // Redirect based on role AFTER state update completes (use Promise to ensure timing)
        Promise.resolve().then(() => {
          if (res.data.user.role === 'recruiter') {
            navigate('/recruiter');
          } else if (res.data.user.role === 'admin') {
            navigate('/admin/dashboard');
          } else {
            // Jobseeker/candidate role
            navigate('/candidate-dashboard');
          }
        });
      }
    } catch (err) {
      console.error('Login error:', err.response?.data || err.message);
      setErrors({ submit: err.response?.data?.message || 'Login failed' });
    }
  };

  const handleOAuthLogin = async (provider, oauthData) => {
    try {
      setOauthLoading(provider);
      const res = await axios.post(`http://localhost:5000/api/auth/oauth/${provider}`, oauthData);

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      // Redirect based on role AFTER state update completes (use Promise to ensure timing)
      Promise.resolve().then(() => {
        if (res.data.user.role === 'recruiter') {
          navigate('/recruiter');
        } else if (res.data.user.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/candidate-dashboard');
        }
      });
    } catch (err) {
      console.error(`${provider} login error:`, err.response?.data || err.message);
      setErrors({ submit: err.response?.data?.message || `${provider} login failed` });
    } finally {
      setOauthLoading(null);
    }
  };

  const handleGoogleLogin = () => {
    // Mock Google login - in production, use Google SDK
    handleOAuthLogin('google', {
      googleId: 'mock_google_' + Math.random().toString(36).substr(2, 9),
      email: 'user@gmail.com',
      name: 'Google User',
      photoUrl: 'https://lh3.googleusercontent.com/a-/mock'
    });
  };

  const handleGitHubLogin = () => {
    // Mock GitHub login - in production, use GitHub OAuth
    handleOAuthLogin('github', {
      githubId: 'mock_github_' + Math.random().toString(36).substr(2, 9),
      email: 'user@github.com',
      name: 'GitHub User',
      photoUrl: 'https://avatars.githubusercontent.com/u/mock'
    });
  };

  const handleLinkedInLogin = () => {
    // Mock LinkedIn login - in production, use LinkedIn OAuth
    handleOAuthLogin('linkedin', {
      linkedinId: 'mock_linkedin_' + Math.random().toString(36).substr(2, 9),
      email: 'user@linkedin.com',
      name: 'LinkedIn User',
      photoUrl: 'https://media.licdn.com/mock'
    });
  };

  const handleMFASubmit = async (e) => {
    e.preventDefault();
    if (!mfaCode || mfaCode.length !== 6) {
      setErrors({ mfaCode: 'MFA code must be 6 digits' });
      return;
    }

    try {
      const res = await axios.post('http://localhost:5000/api/auth/verify-mfa', {
        userId,
        code: mfaCode
      });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);
      const userRole = res.data.user.role;
      if (userRole === 'recruiter') navigate('/recruiter');
      else if (userRole === 'admin') navigate('/admin/dashboard');
      else navigate('/choose-dashboard');
    } catch (err) {
      console.error('MFA error:', err.response?.data || err.message);
      setErrors({ mfaCode: err.response?.data?.message || 'Invalid MFA code' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-50 via-blue-50 to-purple-50 py-12 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-cyan-600 to-blue-600 px-8 py-8">
            <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
            <p className="text-cyan-100">Sign in to your account</p>
          </div>

          {/* Content */}
          <div className="p-8">
            {step === 'credentials' ? (
              <>
                {errors.submit && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800 text-sm font-medium">{errors.submit}</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Email/Phone Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Email or Phone
                    </label>
                    <div className="relative">
                      <FiMail className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        name="emailOrPhone"
                        placeholder="you@example.com"
                        value={formData.emailOrPhone}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                      />
                    </div>
                    {errors.emailOrPhone && (
                      <p className="text-red-600 text-sm mt-2">{errors.emailOrPhone}</p>
                    )}
                  </div>

                  {/* Password Input */}
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <FiLock className="absolute left-3 top-3.5 text-slate-400" />
                      <input
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full pl-10 pr-10 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <FiEyeOff /> : <FiEye />}
                      </button>
                    </div>
                    {errors.password && (
                      <p className="text-red-600 text-sm mt-2">{errors.password}</p>
                    )}
                  </div>

                  {/* Login Button */}
                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-3 rounded-lg hover:from-cyan-700 hover:to-blue-700 font-semibold transition transform hover:scale-105 active:scale-95"
                  >
                    Sign In
                  </button>
                </form>

                {/* Divider */}
                <div className="relative my-8">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-300"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-slate-500 font-medium">Or continue with</span>
                  </div>
                </div>

                {/* OAuth Buttons */}
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={handleGoogleLogin}
                    disabled={oauthLoading !== null}
                    className="flex items-center justify-center py-3 px-4 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition disabled:opacity-50 transform hover:scale-105 active:scale-95"
                    title="Sign in with Google"
                  >
                    {oauthLoading === 'google' ? (
                      <span className="animate-spin">⏳</span>
                    ) : (
                      <FaGoogle className="text-xl text-red-500" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleGitHubLogin}
                    disabled={oauthLoading !== null}
                    className="flex items-center justify-center py-3 px-4 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition disabled:opacity-50 transform hover:scale-105 active:scale-95"
                    title="Sign in with GitHub"
                  >
                    {oauthLoading === 'github' ? (
                      <span className="animate-spin">⏳</span>
                    ) : (
                      <FaGithub className="text-xl text-slate-800" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleLinkedInLogin}
                    disabled={oauthLoading !== null}
                    className="flex items-center justify-center py-3 px-4 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition disabled:opacity-50 transform hover:scale-105 active:scale-95"
                    title="Sign in with LinkedIn"
                  >
                    {oauthLoading === 'linkedin' ? (
                      <span className="animate-spin">⏳</span>
                    ) : (
                      <FaLinkedin className="text-xl text-blue-600" />
                    )}
                  </button>
                </div>

                {/* Footer */}
                <div className="mt-8 text-center">
                  <p className="text-slate-600 text-sm">
                    Don't have an account?{' '}
                    <Link to="/register" className="text-cyan-600 hover:text-cyan-700 font-semibold">
                      Sign up here
                    </Link>
                  </p>
                </div>
              </>
            ) : (
              <>
                {/* MFA Step */}
                <div className="text-center mb-6">
                  <h2 className="text-2xl font-bold text-slate-900">Verify Your Identity</h2>
                  <p className="text-slate-600 text-sm mt-2">
                    Enter the 6-digit code sent to your email or phone
                  </p>
                </div>

                {errors.mfaCode && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-800 text-sm font-medium">{errors.mfaCode}</p>
                  </div>
                )}

                <form onSubmit={handleMFASubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                      Verification Code
                    </label>
                    <input
                      placeholder="000000"
                      value={mfaCode}
                      onChange={handleMFACodeChange}
                      maxLength="6"
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent text-center text-2xl tracking-widest font-bold transition"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 text-white py-3 rounded-lg hover:from-cyan-700 hover:to-blue-700 font-semibold transition transform hover:scale-105 active:scale-95"
                  >
                    Verify
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setStep('credentials');
                      setMfaCode('');
                      setErrors({});
                    }}
                    className="w-full bg-slate-100 text-slate-700 py-3 rounded-lg hover:bg-slate-200 font-semibold transition"
                  >
                    Back to Login
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
