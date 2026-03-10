import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiMic, FiX, FiPlay, FiArrowRight, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

function MockInterviews() {
  const token = localStorage.getItem('token');
  const [interviews, setInterviews] = useState([]);
  const [currentInterview, setCurrentInterview] = useState(null);
  const [selectedRole, setSelectedRole] = useState('Backend Developer');
  const [selectedType, setSelectedType] = useState('Technical');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);

  const roles = ['Frontend Developer', 'Backend Developer', 'Full Stack Developer', 'Data Scientist', 'DevOps Engineer'];
  const types = ['Technical', 'Behavioral', 'HR', 'System Design', 'Full Interview'];

  const startInterview = async () => {
    try {
      setLoading(true);
      // In real app, this would call the API
      // const res = await axios.post('/api/interview-practice/mock-interview', ...)
      const mockInterview = {
        _id: Date.now(),
        targetRole: selectedRole,
        interviewType: selectedType,
        questions: [
          { questionId: '1', question: 'Tell me about your background and experience' },
          { questionId: '2', question: 'Why do you want to join our company?' },
          { questionId: '3', question: 'Describe a challenging project you worked on' }
        ],
        status: 'In Progress',
        overallScore: 0,
        pointsEarned: 0,
        startTime: new Date()
      };
      setCurrentInterview(mockInterview);
      setCurrentQuestion(0);
      setAnswer('');
    } catch (err) {
      console.error('Error starting interview:', err);
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = () => {
    // Submit answer for current question
    alert('Answer submitted! Moving to next question...');
    if (currentQuestion < currentInterview.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswer('');
    } else {
      completeInterview();
    }
  };

  const completeInterview = async () => {
    try {
      setLoading(true);
      // In real app: await axios.post(`/api/interview-practice/mock-interview/${currentInterview._id}/complete`)
      alert('Interview completed! Your score is 78/100');
      setCurrentInterview(null);
    } catch (err) {
      console.error('Error completing interview:', err);
    } finally {
      setLoading(false);
    }
  };

  if (currentInterview) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Interview Header */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Mock Interview</h1>
                <p className="text-slate-600 mt-1">
                  {currentInterview.targetRole} - {currentInterview.interviewType}
                </p>
              </div>
              <button
                onClick={() => setCurrentInterview(null)}
                className="p-2 hover:bg-slate-100 rounded-lg transition"
              >
                <FiX size={24} />
              </button>
            </div>

            {/* Progress */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-700">
                Question {currentQuestion + 1} of {currentInterview.questions.length}
              </span>
              <div className="w-48 bg-slate-200 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full transition-all"
                  style={{
                    width: `${((currentQuestion + 1) / currentInterview.questions.length) * 100}%`
                  }}
                ></div>
              </div>
            </div>
          </div>

          {/* Question */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <div className="flex items-start gap-4 mb-6">
              <FiMic className="text-purple-600 text-2xl flex-shrink-0 mt-1" />
              <h2 className="text-2xl font-bold text-slate-900">
                {currentInterview.questions[currentQuestion].question}
              </h2>
            </div>

            {/* Answer Input */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Your Answer
              </label>
              <textarea
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Type your answer here... (Speak your answer if using voice mode)"
                className="w-full h-56 px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              />
            </div>

            {/* Navigation */}
            <div className="flex gap-4">
              <button
                onClick={submitAnswer}
                disabled={!answer.trim() || loading}
                className="flex-1 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <FiArrowRight size={18} />
                {currentQuestion === currentInterview.questions.length - 1
                  ? 'Complete Interview'
                  : 'Next Question'}
              </button>
            </div>
          </div>

          {/* Interview Tips */}
          <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6">
            <h3 className="font-semibold text-cyan-900 mb-3 flex items-center gap-2">
              <FiAlertCircle /> Interview Tips
            </h3>
            <ul className="space-y-2 text-sm text-cyan-800">
              <li>• Speak clearly and confidently</li>
              <li>• Take a moment to think before answering</li>
              <li>• Use specific examples from your experience</li>
              <li>• Ask clarifying questions if needed</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Mock Interviews</h1>
          <p className="text-slate-600">
            Practice interviews with AI feedback and performance tracking
          </p>
        </div>

        {/* Configuration */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Start a Mock Interview</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Target Role
              </label>
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {roles.map(role => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Interview Type
              </label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                {types.map(type => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={startInterview}
            disabled={loading}
            className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition font-medium disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <FiPlay size={18} />
            {loading ? 'Starting Interview...' : 'Start Mock Interview'}
          </button>
        </div>

        {/* Previous Interviews */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Your Interview History</h2>

          {interviews.length === 0 ? (
            <div className="text-center py-12">
              <FiMic className="text-4xl text-slate-400 mx-auto mb-4" />
              <p className="text-slate-600">No interviews yet. Start your first mock interview!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {interviews.map((interview, idx) => (
                <div key={idx} className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {interview.targetRole}
                      </h3>
                      <p className="text-sm text-slate-600">
                        {interview.interviewType} Interview - Completed
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-purple-600">
                        {interview.overallScore}%
                      </div>
                      <p className="text-sm text-slate-600">{interview.pointsEarned} points</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MockInterviews;
