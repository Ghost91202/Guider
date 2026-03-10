import React, { useState, useEffect } from 'react';
import { FiCode, FiPlay, FiDownload, FiStar, FiFilter, FiArrowRight, FiClipboard, FiRefreshCw } from 'react-icons/fi';
import axios from 'axios';

function CodingPractice() {
  const token = localStorage.getItem('token');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState('Medium');
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [code, setCode] = useState('// Write your solution here\n\nfunction solution() {\n  \n}');
  const [showSolution, setShowSolution] = useState(false);
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [page, setPage] = useState(1);

  const topics = ['Arrays', 'Strings', 'Trees', 'Graphs', 'Dynamic Programming', 'Sorting', 'Searching', 'Hash Tables'];
  const difficulties = ['Easy', 'Medium', 'Hard'];

  useEffect(() => {
    fetchProblems();
  }, [selectedDifficulty, page]);

  const fetchProblems = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/learning/problems', {
        params: {
          difficulty: selectedDifficulty,
          topic: selectedTopic || undefined,
          page,
          limit: 10
        }
      });
      setProblems(res.data.problems || []);
      if (res.data.problems && res.data.problems.length > 0) {
        setSelectedChallenge(res.data.problems[0]);
      }
    } catch (err) {
      console.error('Error fetching problems:', err);
      setProblems([]);
    } finally {
      setLoading(false);
    }
  };

  const submitSolution = async () => {
    if (!selectedChallenge) return;

    try {
      setSubmitting(true);
      const res = await axios.post(
        `/api/learning/problems/${selectedChallenge._id}/submit`,
        { code, language: 'JavaScript' },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setResult({
        success: res.data.success,
        testsPassed: res.data.testsPassed,
        totalTests: res.data.totalTests,
        pointsAwarded: res.data.pointsAwarded,
        message: res.data.message
      });
    } catch (err) {
      console.error('Error submitting solution:', err);
      setResult({
        success: false,
        message: 'Error submitting solution'
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading && problems.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading coding problems...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 flex items-center gap-2">
              <FiCode className="text-green-600" size={32} />
              Coding Practice
            </h1>
            <p className="text-slate-600 mt-2">Solve real coding problems and improve your skills</p>
          </div>
          <button
            onClick={fetchProblems}
            className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg shadow hover:shadow-md"
          >
            <FiRefreshCw size={18} /> Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Left Sidebar - Problem List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <FiFilter size={18} />
                Filters
              </h3>

              {/* Topic Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">Topic</label>
                <select
                  value={selectedTopic}
                  onChange={(e) => { setSelectedTopic(e.target.value); setPage(1); }}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="">All Topics</option>
                  {topics.map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* Difficulty Filter */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-slate-700 mb-2">Difficulty</label>
                <div className="space-y-2">
                  {difficulties.map(d => (
                    <button
                      key={d}
                      onClick={() => { setSelectedDifficulty(d); setPage(1); }}
                      className={`w-full px-3 py-2 rounded-lg text-left ${
                        selectedDifficulty === d
                          ? 'bg-green-600 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              {/* Problem List */}
              <div className="mt-6">
                <h4 className="text-sm font-bold text-slate-900 mb-3">Problems ({problems.length})</h4>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {problems.map((problem) => (
                    <button
                      key={problem._id}
                      onClick={() => setSelectedChallenge(problem)}
                      className={`w-full p-3 rounded-lg text-left text-sm transition ${
                        selectedChallenge?._id === problem._id
                          ? 'bg-green-100 border-2 border-green-600'
                          : 'bg-slate-100 border border-slate-200 hover:bg-slate-150'
                      }`}
                    >
                      <p className="font-semibold text-slate-900">{problem.title}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        <span className={`px-2 py-1 rounded text-white text-xs ${
                          problem.difficulty === 'Easy' ? 'bg-green-500' :
                          problem.difficulty === 'Medium' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}>
                          {problem.difficulty}
                        </span>
                      </p>
                    </button>
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => setPage(Math.max(1, page - 1))}
                    disabled={page === 1}
                    className="flex-1 px-2 py-1 bg-slate-200 rounded text-sm disabled:opacity-50"
                  >
                    Prev
                  </button>
                  <span className="px-2 py-1 text-sm">{page}</span>
                  <button
                    onClick={() => setPage(page + 1)}
                    className="flex-1 px-2 py-1 bg-slate-200 rounded text-sm"
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Problem & Code Editor */}
          <div className="lg:col-span-3">
            {selectedChallenge ? (
              <div className="space-y-6">
                {/* Problem Statement */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-slate-900">{selectedChallenge.title}</h2>
                      <div className="flex gap-2 mt-2">
                        <span className={`px-3 py-1 rounded text-white text-sm font-medium ${
                          selectedChallenge.difficulty === 'Easy' ? 'bg-green-500' :
                          selectedChallenge.difficulty === 'Medium' ? 'bg-yellow-500' : 'bg-red-500'
                        }`}>
                          {selectedChallenge.difficulty}
                        </span>
                        {selectedChallenge.company && (
                          <span className="px-3 py-1 rounded bg-cyan-100 text-cyan-700 text-sm">
                            {selectedChallenge.company}
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => setShowSolution(!showSolution)}
                      className="flex items-center gap-2 px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700"
                    >
                      <FiArrowRight /> {showSolution ? 'Hide' : 'Show'} Solution
                    </button>
                  </div>

                  <p className="text-slate-700 mb-4">{selectedChallenge.description}</p>
                  <p className="text-slate-600 whitespace-pre-wrap">{selectedChallenge.problemStatement}</p>

                  {selectedChallenge.constraints && (
                    <div className="mt-4 p-3 bg-slate-50 rounded-lg">
                      <p className="font-semibold text-slate-900 mb-2">Constraints:</p>
                      <ul className="text-sm text-slate-700 space-y-1">
                        {selectedChallenge.constraints.map((c, i) => (
                          <li key={i}>• {c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Sample Input/Output */}
                {selectedChallenge.sampleInput && (
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white rounded-lg shadow-md p-4">
                      <p className="font-semibold text-slate-900 mb-2">Sample Input</p>
                      <p className="text-sm text-slate-700 font-mono">{selectedChallenge.sampleInput}</p>
                    </div>
                    <div className="bg-white rounded-lg shadow-md p-4">
                      <p className="font-semibold text-slate-900 mb-2">Sample Output</p>
                      <p className="text-sm text-slate-700 font-mono">{selectedChallenge.sampleOutput}</p>
                    </div>
                  </div>
                )}

                {/* Solution */}
                {showSolution && selectedChallenge.solution && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-3">Solution</h3>
                    <div className="bg-slate-900 text-slate-100 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-3">
                      <pre>{selectedChallenge.solution.code}</pre>
                    </div>
                    <p className="text-slate-700 mb-2">{selectedChallenge.solution.explanation}</p>
                    <div className="flex gap-4 text-sm">
                      <span className="text-slate-600">⏱️ Time: {selectedChallenge.solution.timeComplexity}</span>
                      <span className="text-slate-600">💾 Space: {selectedChallenge.solution.spaceComplexity}</span>
                    </div>
                  </div>
                )}

                {/* Code Editor */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-3">Your Solution</h3>
                  <textarea
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full h-64 p-4 border border-slate-300 rounded-lg font-mono text-sm focus:ring-2 focus:ring-green-500"
                    placeholder="Write your code here..."
                  />
                  <div className="flex gap-3 mt-4">
                    <button
                      onClick={submitSolution}
                      disabled={submitting}
                      className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
                    >
                      <FiPlay /> {submitting ? 'Submitting...' : 'Submit Solution'}
                    </button>
                  </div>
                </div>

                {/* Result */}
                {result && (
                  <div className={`rounded-lg shadow-md p-6 ${result.success ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                    <p className={`text-lg font-bold ${result.success ? 'text-green-700' : 'text-red-700'}`}>
                      {result.success ? '✅ Success!' : '❌ Failed'}
                    </p>
                    <p className="text-slate-700 mt-2">{result.message}</p>
                    {result.testsPassed !== undefined && (
                      <p className="text-slate-600 mt-2">
                        {result.testsPassed}/{result.totalTests} test cases passed
                      </p>
                    )}
                    {result.pointsAwarded > 0 && (
                      <p className="text-green-700 font-semibold mt-2">+{result.pointsAwarded} points!</p>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <FiCode size={48} className="mx-auto text-slate-300 mb-4" />
                <p className="text-slate-600">Select a problem to get started</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CodingPractice;
