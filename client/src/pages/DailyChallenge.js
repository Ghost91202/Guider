import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheck, FiClock, FiTrendingUp, FiAward, FiCode, FiHelpCircle, FiCalendar } from 'react-icons/fi';
import axios from 'axios';

function DailyChallenge() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const isDarkTheme = localStorage.getItem('theme') === 'dark';

  const [challenge, setChallenge] = useState({
    date: new Date().toLocaleDateString(),
    codingProblem: {
      id: 1,
      title: 'Two Sum',
      difficulty: 'Easy',
      description: 'Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target.',
      timeLimit: '15 minutes',
      points: 50,
      completed: false,
      testCases: [
        { input: '[2, 7, 11, 15], target=9', output: '[0, 1]' },
        { input: '[3, 2, 4], target=6', output: '[1, 2]' }
      ]
    },
    interviewQuestion: {
      id: 1,
      question: 'Tell me about a time you had to handle a difficult team member.',
      category: 'Behavioral',
      difficulty: 'Medium',
      timeLimit: '10 minutes',
      points: 30,
      completed: false,
      tips: [
        'Use the STAR method (Situation, Task, Action, Result)',
        'Focus on professional approach and communication',
        'Show empathy and conflict resolution skills'
      ]
    },
    completedTasks: 0,
    totalTasks: 2,
    totalPoints: 80,
    earnedPoints: 0,
    streak: 7,
    bestStreak: 12
  });

  const [codingSolution, setCodeSolution] = useState('');
  const [interviewAnswer, setInterviewAnswer] = useState('');
  const [showSolution, setShowSolution] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [submitted, setSubmitted] = useState({
    coding: false,
    interview: false
  });

  useEffect(() => {
    // Fetch daily challenge from API
    // For now, using mock data
  }, []);

  const handleCodingSubmit = async () => {
    try {
      // In production, send to API
      setSubmitted({ ...submitted, coding: true });
      setChallenge({
        ...challenge,
        codingProblem: { ...challenge.codingProblem, completed: true },
        completedTasks: challenge.completedTasks + 1,
        earnedPoints: challenge.earnedPoints + challenge.codingProblem.points
      });
    } catch (error) {
      console.error('Error submitting coding challenge:', error);
    }
  };

  const handleInterviewSubmit = async () => {
    try {
      // In production, send to API for AI evaluation
      setSubmitted({ ...submitted, interview: true });
      setChallenge({
        ...challenge,
        interviewQuestion: { ...challenge.interviewQuestion, completed: true },
        completedTasks: challenge.completedTasks + 1,
        earnedPoints: challenge.earnedPoints + challenge.interviewQuestion.points
      });
    } catch (error) {
      console.error('Error submitting interview answer:', error);
    }
  };

  const allCompleted = challenge.completedTasks === challenge.totalTasks;

  return (
    <div className={`${isDarkTheme ? 'bg-slate-950' : 'bg-slate-50'} min-h-screen py-8`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg p-8 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Today's Challenge</h1>
                <p className="text-green-100 mt-2">Complete both tasks to earn {challenge.totalPoints} points and extend your streak!</p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold">{challenge.streak}</div>
                <p className="text-green-100">Day Streak 🔥</p>
              </div>
            </div>
          </div>

          {/* Progress Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className={`${isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} rounded-lg p-4 border shadow-sm`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium ${isDarkTheme ? 'text-slate-400' : 'text-slate-600'}`}>Progress</p>
                  <p className={`text-2xl font-bold mt-2 ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
                    {challenge.completedTasks}/{challenge.totalTasks}
                  </p>
                </div>
                <FiCheck className={`text-2xl ${allCompleted ? 'text-green-500' : isDarkTheme ? 'text-slate-600' : 'text-slate-300'}`} />
              </div>
            </div>

            <div className={`${isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} rounded-lg p-4 border shadow-sm`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium ${isDarkTheme ? 'text-slate-400' : 'text-slate-600'}`}>Points Earned</p>
                  <p className={`text-2xl font-bold mt-2 ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
                    {challenge.earnedPoints}/{challenge.totalPoints}
                  </p>
                </div>
                <FiAward className="text-2xl text-yellow-500" />
              </div>
            </div>

            <div className={`${isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} rounded-lg p-4 border shadow-sm`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium ${isDarkTheme ? 'text-slate-400' : 'text-slate-600'}`}>Today</p>
                  <p className={`text-sm mt-2 ${isDarkTheme ? 'text-slate-300' : 'text-slate-700'}`}>{challenge.date}</p>
                </div>
                <FiCalendar className="text-2xl text-cyan-500" />
              </div>
            </div>

            <div className={`${isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} rounded-lg p-4 border shadow-sm`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium ${isDarkTheme ? 'text-slate-400' : 'text-slate-600'}`}>Best Streak</p>
                  <p className={`text-2xl font-bold mt-2 ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>{challenge.bestStreak}</p>
                </div>
                <FiTrendingUp className="text-2xl text-purple-500" />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Coding Challenge */}
          <div className={`${isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} rounded-lg border shadow-sm overflow-hidden`}>
            <div className={`${isDarkTheme ? 'bg-slate-700' : 'bg-slate-50'} px-6 py-4 border-b ${isDarkTheme ? 'border-slate-700' : 'border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FiCode className="text-cyan-500 text-xl" />
                  <div>
                    <h2 className={`text-lg font-bold ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
                      {challenge.codingProblem.title}
                    </h2>
                    <p className={`text-sm ${isDarkTheme ? 'text-slate-400' : 'text-slate-600'}`}>
                      Difficulty: {challenge.codingProblem.difficulty}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-yellow-500">{challenge.codingProblem.points}</p>
                  <p className={`text-xs ${isDarkTheme ? 'text-slate-400' : 'text-slate-600'}`}>points</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-slate-300' : 'text-slate-900'}`}>
                  Problem Description
                </label>
                <p className={`p-3 rounded-lg ${isDarkTheme ? 'bg-slate-700 text-slate-300' : 'bg-slate-50 text-slate-700'}`}>
                  {challenge.codingProblem.description}
                </p>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-slate-300' : 'text-slate-900'}`}>
                  Time Limit
                </label>
                <div className="flex items-center gap-2">
                  <FiClock className="text-orange-500" />
                  <span className={isDarkTheme ? 'text-slate-300' : 'text-slate-700'}>
                    {challenge.codingProblem.timeLimit}
                  </span>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-slate-300' : 'text-slate-900'}`}>
                  Test Cases
                </label>
                <div className="space-y-2">
                  {challenge.codingProblem.testCases.map((test, idx) => (
                    <div key={idx} className={`p-3 rounded-lg ${isDarkTheme ? 'bg-slate-700' : 'bg-slate-50'}`}>
                      <p className={`text-sm font-mono ${isDarkTheme ? 'text-slate-300' : 'text-slate-700'}`}>
                        Input: {test.input}
                      </p>
                      <p className={`text-sm font-mono ${isDarkTheme ? 'text-green-400' : 'text-green-600'}`}>
                        Output: {test.output}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-slate-300' : 'text-slate-900'}`}>
                  Your Solution
                </label>
                <textarea
                  value={codingSolution}
                  onChange={(e) => setCodeSolution(e.target.value)}
                  placeholder="Write your solution code here..."
                  disabled={submitted.coding}
                  className={`w-full px-4 py-3 rounded-lg font-mono text-sm border ${
                    submitted.coding
                      ? isDarkTheme
                        ? 'bg-slate-700 border-slate-600 text-slate-300'
                        : 'bg-slate-100 border-slate-300 text-slate-700'
                      : isDarkTheme
                      ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-400'
                      : 'bg-white border-slate-300 placeholder-gray-500'
                  }`}
                  rows={8}
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowSolution(!showSolution)}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                    isDarkTheme
                      ? 'bg-slate-700 hover:bg-slate-600 text-slate-300'
                      : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
                  }`}
                >
                  {showSolution ? 'Hide Solution' : 'Show Solution'}
                </button>
                <button
                  onClick={handleCodingSubmit}
                  disabled={submitted.coding}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                    submitted.coding
                      ? `${isDarkTheme ? 'bg-slate-700 text-slate-500' : 'bg-slate-200 text-slate-500'} cursor-not-allowed`
                      : 'bg-cyan-600 hover:bg-cyan-700 text-white'
                  }`}
                >
                  {submitted.coding ? '✓ Submitted' : 'Submit Solution'}
                </button>
              </div>

              {showSolution && (
                <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'} border`}>
                  <p className={`text-sm font-semibold mb-2 ${isDarkTheme ? 'text-green-200' : 'text-green-900'}`}>
                    Sample Solution
                  </p>
                  <pre className={`text-xs font-mono p-2 rounded ${isDarkTheme ? 'bg-slate-800 text-green-300' : 'bg-white text-green-700'}`}>
{`def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`}
                  </pre>
                </div>
              )}
            </div>
          </div>

          {/* Interview Question */}
          <div className={`${isDarkTheme ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'} rounded-lg border shadow-sm overflow-hidden`}>
            <div className={`${isDarkTheme ? 'bg-slate-700' : 'bg-slate-50'} px-6 py-4 border-b ${isDarkTheme ? 'border-slate-700' : 'border-slate-200'}`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <FiHelpCircle className="text-purple-500 text-xl" />
                  <div>
                    <h2 className={`text-lg font-bold ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
                      Interview Question
                    </h2>
                    <p className={`text-sm ${isDarkTheme ? 'text-slate-400' : 'text-slate-600'}`}>
                      Category: {challenge.interviewQuestion.category}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-yellow-500">{challenge.interviewQuestion.points}</p>
                  <p className={`text-xs ${isDarkTheme ? 'text-slate-400' : 'text-slate-600'}`}>points</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-slate-300' : 'text-slate-900'}`}>
                  Question
                </label>
                <p className={`p-3 rounded-lg text-lg font-medium ${isDarkTheme ? 'bg-slate-700 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
                  {challenge.interviewQuestion.question}
                </p>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-slate-300' : 'text-slate-900'}`}>
                  Time Limit
                </label>
                <div className="flex items-center gap-2">
                  <FiClock className="text-orange-500" />
                  <span className={isDarkTheme ? 'text-slate-300' : 'text-slate-700'}>
                    {challenge.interviewQuestion.timeLimit}
                  </span>
                </div>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkTheme ? 'text-slate-300' : 'text-slate-900'}`}>
                  Your Answer
                </label>
                <textarea
                  value={interviewAnswer}
                  onChange={(e) => setInterviewAnswer(e.target.value)}
                  placeholder="Record your answer here. Try to speak for 30-60 seconds as if you're in an actual interview..."
                  disabled={submitted.interview}
                  className={`w-full px-4 py-3 rounded-lg text-sm border ${
                    submitted.interview
                      ? isDarkTheme
                        ? 'bg-slate-700 border-slate-600 text-slate-300'
                        : 'bg-slate-100 border-slate-300 text-slate-700'
                      : isDarkTheme
                      ? 'bg-slate-700 border-slate-600 text-white placeholder-gray-400'
                      : 'bg-white border-slate-300 placeholder-gray-500'
                  }`}
                  rows={8}
                />
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowTips(!showTips)}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                    isDarkTheme
                      ? 'bg-slate-700 hover:bg-slate-600 text-slate-300'
                      : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
                  }`}
                >
                  {showTips ? 'Hide Tips' : 'Show Tips'}
                </button>
                <button
                  onClick={handleInterviewSubmit}
                  disabled={submitted.interview}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition ${
                    submitted.interview
                      ? `${isDarkTheme ? 'bg-slate-700 text-slate-500' : 'bg-slate-200 text-slate-500'} cursor-not-allowed`
                      : 'bg-purple-600 hover:bg-purple-700 text-white'
                  }`}
                >
                  {submitted.interview ? '✓ Submitted' : 'Submit Answer'}
                </button>
              </div>

              {showTips && (
                <div className={`p-4 rounded-lg ${isDarkTheme ? 'bg-cyan-900 border-cyan-700' : 'bg-cyan-50 border-cyan-200'} border`}>
                  <p className={`text-sm font-semibold mb-3 ${isDarkTheme ? 'text-cyan-200' : 'text-cyan-900'}`}>
                    Tips for Success
                  </p>
                  <ul className="space-y-2">
                    {challenge.interviewQuestion.tips.map((tip, idx) => (
                      <li key={idx} className={`text-sm flex gap-2 ${isDarkTheme ? 'text-cyan-100' : 'text-cyan-800'}`}>
                        <span className="text-cyan-500 font-bold">•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Completion Message */}
        {allCompleted && (
          <div className={`mt-8 p-6 rounded-lg ${isDarkTheme ? 'bg-green-900 border-green-700' : 'bg-green-50 border-green-200'} border`}>
            <div className="flex items-center gap-4">
              <div className="text-4xl">🎉</div>
              <div className="flex-1">
                <h3 className={`text-lg font-bold ${isDarkTheme ? 'text-green-200' : 'text-green-900'}`}>
                  Challenge Completed! 🎉
                </h3>
                <p className={`${isDarkTheme ? 'text-green-100' : 'text-green-800'}`}>
                  You've earned {challenge.earnedPoints} points and extended your streak to {challenge.streak} days!
                </p>
              </div>
              <button
                onClick={() => navigate('/leaderboard')}
                className={`px-6 py-2 rounded-lg font-medium transition ${
                  isDarkTheme
                    ? 'bg-green-700 hover:bg-green-600 text-white'
                    : 'bg-green-600 hover:bg-green-700 text-white'
                }`}
              >
                View Leaderboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DailyChallenge;
