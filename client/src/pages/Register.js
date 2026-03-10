import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { FiUser, FiMail, FiPhone, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { FaGoogle, FaGithub, FaLinkedin } from 'react-icons/fa';

function Register({ setUser }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'jobseeker'
  });
  const [errors, setErrors] = useState({});
  const [oauthLoading, setOauthLoading] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({...formData,[e.target.name]:e.target.value});
    setErrors({...errors, [e.target.name]: ''});
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = 'Valid email required';
    if (!formData.phone.match(/^\d{10}$/)) newErrors.phone = 'Phone must be 10 digits';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      // Register user
      const res = await axios.post('http://localhost:5000/api/auth/register', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: formData.role
      });

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);

      // Activate trial for new users
      try {
        await axios.post(
          'http://localhost:5000/api/trial/activate',
          {},
          { headers: { Authorization: `Bearer ${res.data.token}` } }
        );
      } catch (trialError) {
        console.warn('Trial activation failed:', trialError.response?.data || trialError.message);
        // Don't block registration if trial activation fails
      }

      navigate('/candidate-dashboard');
    } catch (err) {
      console.error('Registration error:', err.response?.data || err.message);
      setErrors({ submit: err.response?.data?.message || 'Registration failed' });
    }
  };

  const handleOAuthLogin = async (provider, oauthData) => {
    try {
      setOauthLoading(provider);
      const res = await axios.post(`http://localhost:5000/api/auth/oauth/${provider}`, oauthData);

      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      setUser(res.data.user);

      // Activate trial for new users
      try {
        await axios.post(
          'http://localhost:5000/api/trial/activate',
          {},
          { headers: { Authorization: `Bearer ${res.data.token}` } }
        );
      } catch (trialError) {
        console.warn('Trial activation failed:', trialError.response?.data || trialError.message);
      }

      navigate('/candidate-dashboard');
    } catch (err) {
      console.error(`${provider} login error:`, err.response?.data || err.message);
      setErrors({ submit: err.response?.data?.message || `${provider} login failed` });
    } finally {
      setOauthLoading(null);
    }
  };

  const handleGoogleLogin = () => {
    handleOAuthLogin('google', {
      googleId: 'mock_google_' + Math.random().toString(36).substr(2, 9),
      email: 'user@gmail.com',
      name: 'Google User',
      photoUrl: 'https://lh3.googleusercontent.com/a-/mock'
    });
  };

  const handleGitHubLogin = () => {
    handleOAuthLogin('github', {
      githubId: 'mock_github_' + Math.random().toString(36).substr(2, 9),
      email: 'user@github.com',
      name: 'GitHub User',
      photoUrl: 'https://avatars.githubusercontent.com/u/mock'
    });
  };

  const handleLinkedInLogin = () => {
    handleOAuthLogin('linkedin', {
      linkedinId: 'mock_linkedin_' + Math.random().toString(36).substr(2, 9),
      email: 'user@linkedin.com',
      name: 'LinkedIn User',
      photoUrl: 'https://media.licdn.com/mock'
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-50 via-pink-50 to-red-50 py-12 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-8">
            <h1 className="text-3xl font-bold text-white mb-2">Join Guider</h1>
            <p className="text-purple-100">Create your account to get started</p>
          </div>

          {/* Content */}
          <div className="p-8">
            {errors.submit && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800 text-sm font-medium">{errors.submit}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-3.5 text-slate-400" />
                  <input
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  />
                </div>
                {errors.name && <p className="text-red-600 text-sm mt-2">{errors.name}</p>}
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-3.5 text-slate-400" />
                  <input
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  />
                </div>
                {errors.email && <p className="text-red-600 text-sm mt-2">{errors.email}</p>}
              </div>

              {/* Phone Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <FiPhone className="absolute left-3 top-3.5 text-slate-400" />
                  <input
                    name="phone"
                    placeholder="1234567890"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  />
                </div>
                {errors.phone && <p className="text-red-600 text-sm mt-2">{errors.phone}</p>}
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
                    className="w-full pl-10 pr-10 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {errors.password && <p className="text-red-600 text-sm mt-2">{errors.password}</p>}
              </div>

              {/* Confirm Password Input */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-3.5 text-slate-400" />
                  <input
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full pl-10 pr-10 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600"
                  >
                    {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {errors.confirmPassword && <p className="text-red-600 text-sm mt-2">{errors.confirmPassword}</p>}
              </div>

              {/* Role Selection */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  I am a:
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                >
                  <option value="jobseeker">Job Seeker</option>
                  <option value="recruiter">Recruiter</option>
                </select>
              </div>

              {/* Register Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 font-semibold transition transform hover:scale-105 active:scale-95"
              >
                Create Account
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-slate-500 font-medium">Or sign up with</span>
              </div>
            </div>

            {/* OAuth Buttons */}
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={oauthLoading !== null}
                className="flex items-center justify-center py-3 px-4 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition disabled:opacity-50 transform hover:scale-105 active:scale-95"
                title="Sign up with Google"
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
                title="Sign up with GitHub"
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
                title="Sign up with LinkedIn"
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
                Already have an account?{' '}
                <Link to="/login" className="text-purple-600 hover:text-purple-700 font-semibold">
                  Sign in here
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
