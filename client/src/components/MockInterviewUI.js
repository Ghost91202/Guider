import React, { useState } from 'react';
import { FiPlay, FiSkipForward, FiFlag, FiBarChart2 } from 'react-icons/fi';

function MockInterviewUI() {
  const [step, setStep] = useState('setup'); // setup, interview, results
  const [jobRole, setJobRole] = useState('');
  const [interviewType, setInterviewType] = useState('Mixed');
  const [difficulty, setDifficulty] = useState('Medium');
  const [sessionId, setSessionId] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userResponse, setUserResponse] = useState('');
  const [sessionData, setSessionData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  const jobRoles = [
    'Backend Developer',
    'Frontend Developer',
    'Full Stack Developer',
    'Data Scientist',
    'DevOps Engineer'
  ];

  const interviewTypes = ['Technical', 'Behavioral', 'Mixed'];
  const difficulties = ['Easy', 'Medium', 'Hard', 'Expert'];

  const startInterview = async () => {
    if (!jobRole) {
      setError('Please select a job role');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/ai/mock-interview/start', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          jobRole,
          interviewType,
          difficulty
        })
      });

      if (!response.ok) {
        throw new Error('Failed to start interview');
      }

      const data = await response.json();
      setSessionId(data.sessionId);
      setSessionData(data.session);

      if (data.session.questions && data.session.questions.length > 0) {
        setCurrentQuestion(data.session.questions[0]);
      }

      setStep('interview');
    } catch (err) {
      console.error('Error starting interview:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const submitResponse = async () => {
    if (!userResponse.trim()) {
      setError('Please provide an answer');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5000/api/ai/mock-interview/submit-response', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          sessionId,
          questionId: currentQuestion.questionId,
          response: userResponse
        })
      });

      if (!response.ok) {
        throw new Error('Failed to submit response');
      }

      const data = await response.json();

      if (data.sessionComplete) {
        setStep('results');
        setSessionData(data);
      } else if (data.nextQuestionId) {
        // Load next question
        const sessionResponse = await fetch(
          `http://localhost:5000/api/ai/mock-interview/session/${sessionId}`,
          { headers: { 'Authorization': `Bearer ${token}` } }
        );
        const sessionUpdated = await sessionResponse.json();
        const nextQ = sessionUpdated.session.questions.find(
          q => q.questionId === data.nextQuestionId
        );
        setCurrentQuestion(nextQ);
        setUserResponse('');
        setSessionData(sessionUpdated.session);
      }
    } catch (err) {
      console.error('Error submitting response:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (step === 'setup') {
    return (
      <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-6 max-w-2xl">
        <h2 className="text-2xl font-bold text-slate-900 text-white mb-6">
          🎬 AI Mock Interview
        </h2>

        <div className="space-y-6">
          {/* Job Role */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
              Target Job Role *
            </label>
            <select
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 bg-slate-700 text-white"
            >
              <option value="">Select a role...</option>
              {jobRoles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          {/* Interview Type */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
              Interview Type
            </label>
            <div className="grid grid-cols-3 gap-3">
              {interviewTypes.map(type => (
                <button
                  key={type}
                  onClick={() => setInterviewType(type)}
                  className={`p-3 rounded-lg border-2 transition ${
                    interviewType === type
                      ? 'border-cyan-500 bg-cyan-50 bg-cyan-900'
                      : 'border-slate-200 border-slate-600'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
              Difficulty Level
            </label>
            <div className="grid grid-cols-2 gap-3">
              {difficulties.map(d => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`p-3 rounded-lg border-2 transition ${
                    difficulty === d
                      ? 'border-cyan-500 bg-cyan-50 bg-cyan-900'
                      : 'border-slate-200 border-slate-600'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 bg-red-900 border border-red-200 border-red-700 rounded-lg text-red-700 text-red-300">
              {error}
            </div>
          )}

          {/* Start Button */}
          <button
            onClick={startInterview}
            disabled={loading || !jobRole}
            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 transition flex items-center justify-center gap-2"
          >
            <FiPlay size={20} />
            {loading ? 'Starting...' : 'Start Interview'}
          </button>

          <div className="p-4 bg-cyan-50 bg-cyan-900 rounded-lg text-sm text-slate-700 text-cyan-200">
            💡 <strong>Tip:</strong> Answer questions clearly and concisely. The AI will evaluate your technical accuracy, clarity, and confidence.
          </div>
        </div>
      </div>
    );
  }

  if (step === 'interview' && currentQuestion) {
    const questionNumber = currentQuestion.questionId || 1;
    const totalQuestions = sessionData?.totalQuestions || 5;

    return (
      <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-6 max-w-4xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-slate-900 text-white">
            Question {questionNumber} of {totalQuestions}
          </h2>
          <div className="text-sm text-slate-600 text-slate-400">
            {currentQuestion.difficulty} • {currentQuestion.category}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 bg-slate-700 rounded-full h-2 mb-6">
          <div
            className="bg-cyan-600 h-2 rounded-full transition-all"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          ></div>
        </div>

        {/* Question */}
        <div className="bg-cyan-50 bg-cyan-900 p-6 rounded-lg mb-6">
          <p className="text-lg text-slate-900 text-white">
            {currentQuestion.question}
          </p>
        </div>

        {/* Tips */}
        {currentQuestion.tips && currentQuestion.tips.length > 0 && (
          <div className="mb-6 p-4 bg-yellow-50 bg-yellow-900 rounded-lg">
            <p className="text-sm font-semibold text-slate-900 text-white mb-2">💡 Tips:</p>
            <ul className="text-sm text-slate-700 text-yellow-200 space-y-1">
              {currentQuestion.tips.map((tip, idx) => (
                <li key={idx}>• {tip}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Response Input */}
        <div className="mb-6">
          <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
            Your Answer
          </label>
          <textarea
            value={userResponse}
            onChange={(e) => setUserResponse(e.target.value)}
            placeholder="Type your answer here..."
            className="w-full px-4 py-3 border border-slate-300 border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 bg-slate-700 text-white"
            rows="5"
            disabled={loading}
          />
        </div>

        {error && (
          <div className="p-3 bg-red-50 bg-red-900 border border-red-200 border-red-700 rounded-lg text-red-700 text-red-300 mb-6">
            {error}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            onClick={submitResponse}
            disabled={loading || !userResponse.trim()}
            className="flex-1 bg-cyan-600 text-white py-3 rounded-lg font-semibold hover:bg-cyan-700 disabled:opacity-50 transition flex items-center justify-center gap-2"
          >
            {loading ? '⏳ Evaluating...' : '✅ Submit Answer'}
          </button>
        </div>
      </div>
    );
  }

  if (step === 'results' && sessionData) {
    const analysis = sessionData.analysis || {};

    return (
      <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-6 max-w-4xl">
        <h2 className="text-2xl font-bold text-slate-900 text-white mb-2">
          📊 Interview Results
        </h2>
        <p className="text-slate-600 text-slate-400 mb-6">
          Your performance analysis
        </p>

        {/* Overall Score */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900 dark:to-blue-900 p-6 rounded-lg mb-6 text-center">
          <div className="text-5xl font-bold text-green-600 text-green-400 mb-2">
            {analysis.overallScore || 0}%
          </div>
          <p className="text-slate-900 text-white font-semibold">Overall Performance</p>
        </div>

        {/* Detailed Scores */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {analysis.technicalCorrectness && (
            <div className="p-4 bg-slate-50 bg-slate-700 rounded-lg">
              <p className="text-sm text-slate-600 text-slate-400">Technical Correctness</p>
              <p className="text-2xl font-bold text-slate-900 text-white">
                {analysis.technicalCorrectness.score}%
              </p>
              <p className="text-xs text-slate-600 text-slate-400 mt-2">
                {analysis.technicalCorrectness.feedback}
              </p>
            </div>
          )}
          {analysis.clarity && (
            <div className="p-4 bg-slate-50 bg-slate-700 rounded-lg">
              <p className="text-sm text-slate-600 text-slate-400">Clarity</p>
              <p className="text-2xl font-bold text-slate-900 text-white">
                {analysis.clarity.score}%
              </p>
              <p className="text-xs text-slate-600 text-slate-400 mt-2">
                {analysis.clarity.feedback}
              </p>
            </div>
          )}
          {analysis.confidence && (
            <div className="p-4 bg-slate-50 bg-slate-700 rounded-lg">
              <p className="text-sm text-slate-600 text-slate-400">Confidence</p>
              <p className="text-2xl font-bold text-slate-900 text-white">
                {analysis.confidence.score}%
              </p>
              <p className="text-xs text-slate-600 text-slate-400 mt-2">
                {analysis.confidence.feedback}
              </p>
            </div>
          )}
        </div>

        {/* Strengths */}
        {analysis.strengths && analysis.strengths.length > 0 && (
          <div className="mb-6 p-4 bg-green-50 bg-green-900 rounded-lg">
            <p className="font-semibold text-slate-900 text-white mb-2">✅ Strengths</p>
            <ul className="space-y-1">
              {analysis.strengths.map((strength, idx) => (
                <li key={idx} className="text-sm text-slate-700 text-green-200">
                  • {strength}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Areas for Improvement */}
        {analysis.areasForImprovement && analysis.areasForImprovement.length > 0 && (
          <div className="mb-6 p-4 bg-orange-50 bg-orange-900 rounded-lg">
            <p className="font-semibold text-slate-900 text-white mb-2">📈 Areas for Improvement</p>
            <ul className="space-y-1">
              {analysis.areasForImprovement.map((area, idx) => (
                <li key={idx} className="text-sm text-slate-700 text-orange-200">
                  • {area}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Recommendations */}
        {analysis.recommendations && analysis.recommendations.length > 0 && (
          <div className="mb-6 p-4 bg-cyan-50 bg-cyan-900 rounded-lg">
            <p className="font-semibold text-slate-900 text-white mb-2">💡 Recommendations</p>
            <ul className="space-y-1">
              {analysis.recommendations.map((rec, idx) => (
                <li key={idx} className="text-sm text-slate-700 text-cyan-200">
                  • {rec}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Actions */}
        <button
          onClick={() => {
            setStep('setup');
            setUserResponse('');
            setCurrentQuestion(null);
            setSessionData(null);
          }}
          className="w-full px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
        >
          Try Another Interview
        </button>
      </div>
    );
  }

  return null;
}

export default MockInterviewUI;
