import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FiTarget, FiTrendingUp, FiAward, FiBook, FiCode, FiMic,
  FiBarChart2, FiUsers, FiCalendar, FiCheck, FiArrowRight,
  FiStar, FiBriefcase, FiMap, FiPercent
} from 'react-icons/fi';

function InterviewPracticeDashboard() {
  const token = localStorage.getItem('token');
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState(null);
  const [selectedRole, setSelectedRole] = useState('Backend Developer');
  const [experienceLevel, setExperienceLevel] = useState('Mid Level');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/interview-practice/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setDashboardData(res.data);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async () => {
    try {
      await axios.put(
        '/api/interview-practice/profile',
        { targetRole: selectedRole, experienceLevel },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      await fetchDashboardData();
    } catch (err) {
      console.error('Error updating profile:', err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading Interview Practice Dashboard...</p>
        </div>
      </div>
    );
  }

  const practice = dashboardData?.practice || {};
  const stats = dashboardData?.stats || {};

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Interview Practice Hub</h1>
          <p className="text-slate-600">Master interview skills and land your dream job</p>
        </div>

        {/* Profile Setup Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Target Role
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="Data Scientist">Data Scientist</option>
                <option value="DevOps Engineer">DevOps Engineer</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Experience Level
              </label>
              <select
                value={experienceLevel}
                onChange={(e) => setExperienceLevel(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                <option value="Entry Level">Entry Level</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior">Senior</option>
                <option value="Lead">Lead</option>
              </select>
            </div>
          </div>
          <button
            onClick={updateProfile}
            className="mt-4 w-full bg-cyan-600 text-white py-2 rounded-lg hover:bg-cyan-700 transition"
          >
            Update Profile
          </button>
        </div>

        {/* Interview Readiness Score */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                Interview Readiness Score
              </h3>
              <p className="text-slate-600">Track your overall preparation progress</p>
            </div>
            <div className="text-right">
              <div className="text-5xl font-bold text-cyan-600">
                {practice.interviewReadinessScore || 0}%
              </div>
              <p className="text-slate-600 text-sm mt-2">Overall Readiness</p>
            </div>
          </div>

          {/* Score Breakdown */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Coding Accuracy</span>
                <FiCode className="text-cyan-600" />
              </div>
              <div className="mt-2 text-2xl font-bold text-cyan-600">
                {stats.codingAccuracy || 0}%
              </div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Mock Interview</span>
                <FiMic className="text-green-600" />
              </div>
              <div className="mt-2 text-2xl font-bold text-green-600">
                {stats.mockInterviewScore || 0}%
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-700">Practice Score</span>
                <FiTarget className="text-purple-600" />
              </div>
              <div className="mt-2 text-2xl font-bold text-purple-600">
                {stats.practiceScore || 0}%
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-slate-700">Total Progress</span>
              <span className="text-sm font-medium text-slate-600">
                {practice.interviewReadinessScore || 0}% Complete
              </span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r bg-black h-2 rounded-full transition-all duration-500"
                style={{ width: `${practice.interviewReadinessScore || 0}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Key Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Questions Attempted</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {stats.questionsAttempted || 0}
                </p>
              </div>
              <FiBook className="text-cyan-600 text-3xl opacity-50" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Points</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {stats.totalPoints || 0}
                </p>
              </div>
              <FiAward className="text-yellow-600 text-3xl opacity-50" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Current Streak</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {stats.currentStreak || 0} days
                </p>
              </div>
              <FiTrendingUp className="text-green-600 text-3xl opacity-50" />
            </div>
          </div>
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Practice Hours</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">
                  {practice.totalPracticeHours || 0} hrs
                </p>
              </div>
              <FiCalendar className="text-purple-600 text-3xl opacity-50" />
            </div>
          </div>
        </div>

        {/* Main Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Interview Questions */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Interview Questions</h3>
                  <p className="text-cyan-100 text-sm mt-1">Master common questions</p>
                </div>
                <FiBook className="text-3xl text-cyan-200" />
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Technical Questions
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Behavioral Questions
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> HR Questions
                </div>
              </div>
              <a
                href="/interview-questions"
                className="inline-flex items-center text-cyan-600 hover:text-cyan-700 font-medium"
              >
                View Questions <FiArrowRight className="ml-2" />
              </a>
            </div>
          </div>

          {/* Coding Challenges */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="bg-gradient-to-r from-green-600 to-green-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Coding Challenges</h3>
                  <p className="text-green-100 text-sm mt-1">Solve technical problems</p>
                </div>
                <FiCode className="text-3xl text-green-200" />
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Easy, Medium, Hard
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Multiple Topics
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Instant Feedback
                </div>
              </div>
              <a
                href="/coding-practice"
                className="inline-flex items-center text-green-600 hover:text-green-700 font-medium"
              >
                Start Coding <FiArrowRight className="ml-2" />
              </a>
            </div>
          </div>

          {/* Mock Interviews */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Mock Interviews</h3>
                  <p className="text-purple-100 text-sm mt-1">Simulate real interviews</p>
                </div>
                <FiMic className="text-3xl text-purple-200" />
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Technical Interviews
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> AI Feedback
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Performance Tracking
                </div>
              </div>
              <a
                href="/mock-interviews"
                className="inline-flex items-center text-purple-600 hover:text-purple-700 font-medium"
              >
                Start Mock Interview <FiArrowRight className="ml-2" />
              </a>
            </div>
          </div>

          {/* Job Roadmaps */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="bg-gradient-to-r from-orange-600 to-orange-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Job Roadmaps</h3>
                  <p className="text-orange-100 text-sm mt-1">30-day learning paths</p>
                </div>
                <FiMap className="text-3xl text-orange-200" />
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> 5 Learning Stages
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Structured Plan
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Progress Tracking
                </div>
              </div>
              <a
                href="/job-roadmaps"
                className="inline-flex items-center text-orange-600 hover:text-orange-700 font-medium"
              >
                View Roadmaps <FiArrowRight className="ml-2" />
              </a>
            </div>
          </div>

          {/* Skill Gap Analysis */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="bg-gradient-to-r from-red-600 to-red-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Skill Gap Analyzer</h3>
                  <p className="text-red-100 text-sm mt-1">Find missing skills</p>
                </div>
                <FiPercent className="text-3xl text-red-200" />
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Skill Assessment
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Resource Recommendations
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Learning Priorities
                </div>
              </div>
              <a
                href="/skill-gap"
                className="inline-flex items-center text-red-600 hover:text-red-700 font-medium"
              >
                Analyze Skills <FiArrowRight className="ml-2" />
              </a>
            </div>
          </div>

          {/* Performance Tracker */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Performance Tracker</h3>
                  <p className="text-indigo-100 text-sm mt-1">Monitor progress</p>
                </div>
                <FiBarChart2 className="text-3xl text-indigo-200" />
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-3 mb-4">
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Detailed Metrics
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Progress Charts
                </div>
                <div className="flex items-center text-slate-700">
                  <FiCheck className="mr-2 text-green-600" /> Insights & Tips
                </div>
              </div>
              <a
                href="/performance-tracker"
                className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium"
              >
                View Dashboard <FiArrowRight className="ml-2" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Company Interview Prep */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <FiBriefcase className="text-cyan-600 text-2xl mr-3" />
              <h3 className="text-lg font-semibold text-slate-900">
                Company Interview Guides
              </h3>
            </div>
            <p className="text-slate-600 mb-4">
              Learn specific interview processes for tech companies like Google, Amazon, Microsoft
            </p>
            <a
              href="/company-interview-prep"
              className="inline-flex items-center text-cyan-600 hover:text-cyan-700 font-medium"
            >
              Explore Guides <FiArrowRight className="ml-2" />
            </a>
          </div>

          {/* Leaderboard */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center mb-4">
              <FiUsers className="text-yellow-600 text-2xl mr-3" />
              <h3 className="text-lg font-semibold text-slate-900">
                Leaderboard & Rankings
              </h3>
            </div>
            <p className="text-slate-600 mb-4">
              Compete with other candidates and see your rank based on points and performance
            </p>
            <a
              href="/leaderboard"
              className="inline-flex items-center text-yellow-600 hover:text-yellow-700 font-medium"
            >
              View Leaderboard <FiArrowRight className="ml-2" />
            </a>
          </div>
        </div>

        {/* Daily Challenge CTA */}
        <div className="bg-gradient-to-r bg-black rounded-lg shadow-lg p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-3">Daily Challenge</h3>
              <p className="text-cyan-100 mb-4">
                Complete daily challenges to build your streak, earn points, and improve your skills consistently.
              </p>
              <a
                href="/daily-challenge"
                className="inline-block bg-white text-cyan-600 px-6 py-3 rounded-lg font-medium hover:bg-slate-100 transition"
              >
                Start Today's Challenge
              </a>
            </div>
            <div className="text-right">
              <div className="text-5xl font-bold text-cyan-100 opacity-30">
                {stats.currentStreak || 0}
              </div>
              <p className="text-cyan-100 mt-2">Day Streak</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterviewPracticeDashboard;
