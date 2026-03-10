import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './CodingPractice.css';
import ProblemLibrary from '../../components/CodingPractice/ProblemLibrary';
import CodingEditor from '../../components/CodingPractice/CodingEditor';
import TestResults from '../../components/CodingPractice/TestResults';
import UserProgress from '../../components/CodingPractice/UserProgress';

const CodingPractice = () => {
  const [activeTab, setActiveTab] = useState('problems');
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [testResults, setTestResults] = useState(null);
  const [userProgress, setUserProgress] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [filters, setFilters] = useState({
    difficulty: '',
    category: '',
    search: ''
  });

  // Fetch problems
  const fetchProblems = async () => {
    try {
      setLoading(true);
      const query = new URLSearchParams({
        ...filters,
        limit: 20,
        page: 1
      });

      const response = await axios.get(`/api/coding-practice/problems?${query}`);
      const problemsData = response.data.problems || [];
      setProblems(problemsData);

      // Auto-select first problem if none selected
      if (problemsData.length > 0 && !selectedProblem) {
        setSelectedProblem(problemsData[0]);
      }
    } catch (error) {
      console.error('Error fetching problems:', error);
      setProblems([]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user progress
  const fetchUserProgress = async () => {
    try {
      const token = localStorage.getItem('authToken') || localStorage.getItem('token');
      if (!token) {
        console.warn('No auth token found');
        return;
      }
      const response = await axios.get('/api/coding-practice/progress', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUserProgress(response.data);
    } catch (error) {
      console.error('Error fetching progress:', error);
    }
  };

  // Fetch leaderboard
  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get('/api/coding-practice/leaderboard/global?limit=20');
      setLeaderboard(response.data);
    } catch (error) {
      console.error('Error fetching leaderboard:', error);
    }
  };

  useEffect(() => {
    fetchProblems();
  }, [filters]);

  useEffect(() => {
    if (activeTab === 'progress') {
      fetchUserProgress();
    } else if (activeTab === 'leaderboard') {
      fetchLeaderboard();
    }
  }, [activeTab]);

  const handleProblemSelect = (problem) => {
    setSelectedProblem(problem);
    setTestResults(null);
    setActiveTab('editor');
  };

  const handleSubmit = async (code, language) => {
    if (!selectedProblem) return;

    try {
      setSubmitting(true);
      const token = localStorage.getItem('authToken') || localStorage.getItem('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};

      const response = await axios.post(
        `/api/coding-practice/submit/${selectedProblem._id}`,
        { code, language },
        { headers }
      );

      setTestResults({
        success: response.data.success,
        testResults: response.data.testResults,
        totalTests: response.data.totalTests,
        passedTests: response.data.passedTests,
        runtime: response.data.submission?.runtime,
        memory: response.data.submission?.memory,
        pointsEarned: response.data.submission?.pointsEarned,
        message: response.data.message
      });

      if (response.data.success) {
        fetchUserProgress();
      }
    } catch (error) {
      console.error('Error submitting solution:', error);
      setTestResults({
        success: false,
        error: error.response?.data?.error || error.message,
        testResults: []
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="coding-practice-container">
      {/* Header */}
      <div className="coding-practice-header">
        <h1>Advanced Coding Practice</h1>
        <p>Master algorithms and data structures through hands-on problem solving</p>
      </div>

      {/* Navigation Tabs */}
      <div className="coding-practice-tabs">
        <button
          className={`tab ${activeTab === 'problems' ? 'active' : ''}`}
          onClick={() => setActiveTab('problems')}
        >
          📚 Problems
        </button>
        <button
          className={`tab ${activeTab === 'editor' ? 'active' : ''}`}
          onClick={() => setActiveTab('editor')}
          disabled={!selectedProblem}
        >
          💻 Code Editor
        </button>
        <button
          className={`tab ${activeTab === 'progress' ? 'active' : ''}`}
          onClick={() => setActiveTab('progress')}
        >
          📊 Progress
        </button>
        <button
          className={`tab ${activeTab === 'leaderboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('leaderboard')}
        >
          🏆 Leaderboard
        </button>
      </div>

      {/* Content */}
      <div className="coding-practice-content">
        {activeTab === 'problems' && (
          <ProblemLibrary
            problems={problems}
            loading={loading}
            filters={filters}
            setFilters={setFilters}
            onProblemSelect={handleProblemSelect}
          />
        )}

        {activeTab === 'editor' && selectedProblem && (
          <CodingEditor
            problem={selectedProblem}
            onSubmit={handleSubmit}
            submitting={submitting}
            testResults={testResults}
          />
        )}

        {activeTab === 'progress' && (
          <UserProgress userProgress={userProgress} />
        )}

        {activeTab === 'leaderboard' && (
          <div className="leaderboard-container">
            <h2>Global Leaderboard</h2>
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Username</th>
                  <th>Score</th>
                  <th>Problems Solved</th>
                  <th>Current Streak</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((entry, index) => (
                  <tr key={entry._id}>
                    <td className="rank">{index + 1}</td>
                    <td>{entry.username}</td>
                    <td className="score">{entry.totalScore}</td>
                    <td>{entry.problemsSolved}</td>
                    <td className="streak">🔥 {entry.currentStreak}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default CodingPractice;
