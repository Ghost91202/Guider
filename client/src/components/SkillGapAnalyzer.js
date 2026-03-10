import React, { useState } from 'react';
import { FiTrendingUp, FiTarget, FiAlertCircle } from 'react-icons/fi';

function SkillGapAnalyzer() {
  const [step, setStep] = useState('input');
  const [targetRole, setTargetRole] = useState('');
  const [candidateSkills, setCandidateSkills] = useState('');
  const [analysis, setAnalysis] = useState(null);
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

  const analyzeGaps = async () => {
    if (!targetRole || !candidateSkills) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');
    setStep('analyzing');

    try {
      const skillsArray = candidateSkills.split(',').map(s => s.trim()).filter(s => s);

      const response = await fetch('http://localhost:5000/api/ai/skill-gap-analysis', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          candidateSkills: skillsArray,
          targetJobRole: targetRole
        })
      });

      if (!response.ok) {
        throw new Error(`Failed to analyze skill gaps: ${response.statusText}`);
      }

      const data = await response.json();
      setAnalysis(data.analysis);
      setStep('results');
    } catch (err) {
      console.error('Error analyzing skill gaps:', err);
      setError(err.message);
      setStep('input');
    } finally {
      setLoading(false);
    }
  };

  const getGapColor = (gap) => {
    switch (gap) {
      case 'None':
        return 'bg-green-100 text-green-800 bg-green-900 text-green-200';
      case 'Small':
        return 'bg-cyan-100 text-cyan-800 bg-cyan-900 text-cyan-200';
      case 'Medium':
        return 'bg-yellow-100 text-yellow-800 bg-yellow-900 text-yellow-200';
      case 'Large':
        return 'bg-orange-100 text-orange-800 bg-orange-900 text-orange-200';
      case 'Critical':
        return 'bg-red-100 text-red-800 bg-red-900 text-red-200';
      default:
        return 'bg-slate-100 text-slate-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Critical':
        return 'border-red-500';
      case 'High':
        return 'border-orange-500';
      case 'Medium':
        return 'border-yellow-500';
      case 'Low':
        return 'border-green-500';
      default:
        return 'border-slate-500';
    }
  };

  if (step === 'input') {
    return (
      <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-6 max-w-2xl">
        <h2 className="text-2xl font-bold text-slate-900 text-white mb-6">
          🔍 Skill Gap Analyzer
        </h2>

        <div className="space-y-6">
          {/* Target Role */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
              Target Job Role *
            </label>
            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 bg-slate-700 text-white"
            >
              <option value="">Select a role...</option>
              {jobRoles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          {/* Current Skills */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
              Your Current Skills (comma-separated) *
            </label>
            <textarea
              value={candidateSkills}
              onChange={(e) => setCandidateSkills(e.target.value)}
              placeholder="e.g., JavaScript, React, HTML/CSS, Git, REST APIs"
              className="w-full px-4 py-2 border border-slate-300 border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 bg-slate-700 text-white"
              rows="4"
            />
            <p className="text-xs text-slate-600 text-slate-400 mt-2">
              List all skills you already have, comma-separated
            </p>
          </div>

          {error && (
            <div className="p-3 bg-red-50 bg-red-900 border border-red-200 border-red-700 rounded-lg text-red-700 text-red-300">
              {error}
            </div>
          )}

          {/* Analyze Button */}
          <button
            onClick={analyzeGaps}
            disabled={loading || !targetRole || !candidateSkills}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 transition"
          >
            {loading ? 'Analyzing...' : 'Analyze Skill Gaps'}
          </button>
        </div>
      </div>
    );
  }

  if (step === 'analyzing') {
    return (
      <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-12 text-center">
        <div className="animate-spin text-4xl mb-4">🔄</div>
        <h3 className="text-xl font-bold text-slate-900 text-white mb-2">
          Analyzing Your Skills
        </h3>
        <p className="text-slate-600 text-slate-400">
          Comparing your profile with {targetRole} requirements...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900 text-white">
          Skill Gap Analysis: {targetRole}
        </h2>
        <button
          onClick={() => {
            setStep('input');
            setAnalysis(null);
            setTargetRole('');
            setCandidateSkills('');
          }}
          className="px-4 py-2 bg-slate-100 bg-slate-700 rounded-lg hover:bg-slate-200"
        >
          🔄 New Analysis
        </button>
      </div>

      {analysis && (
        <div className="space-y-6">
          {/* Match Score */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900 dark:to-cyan-900 p-6 rounded-lg">
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-600 text-cyan-400">
                  {analysis.match || 0}%
                </div>
                <p className="text-sm text-slate-700 text-cyan-200 mt-2">Match Score</p>
              </div>
              <div className="text-center border-l border-r border-slate-200 border-slate-700">
                <div className="text-4xl font-bold text-cyan-600 text-cyan-400">
                  {analysis.readinessScore || 0}%
                </div>
                <p className="text-sm text-slate-700 text-cyan-200 mt-2">Readiness Score</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-purple-600 text-purple-400">
                  {analysis.overallGap || 0}%
                </div>
                <p className="text-sm text-slate-700 text-purple-200 mt-2">Overall Gap</p>
              </div>
            </div>
          </div>

          {/* Summary */}
          {analysis.summary && (
            <div className="p-4 bg-slate-50 bg-slate-700 rounded-lg">
              <p className="text-slate-900 text-white">{analysis.summary}</p>
            </div>
          )}

          {/* Skill Gaps */}
          {analysis.skillGaps && analysis.skillGaps.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900 text-white mb-4">
                📊 Skill Gaps
              </h3>
              <div className="space-y-3">
                {analysis.skillGaps.map((gap, idx) => (
                  <div key={idx} className={`border-l-4 pl-4 py-3 ${getPriorityColor(gap.priority)}`}>
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-semibold text-slate-900 text-white">
                        {gap.skill}
                      </p>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getGapColor(gap.gap)}`}>
                        {gap.gap} Gap
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 text-slate-400">
                      Current: {gap.candidateLevel} → Required: {gap.requiredLevel}
                    </p>
                    {gap.estimatedLearningHours && (
                      <p className="text-xs text-slate-600 text-slate-400 mt-1">
                        ⏱️ Estimated Learning: {gap.estimatedLearningHours} hours
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Strengths */}
          {analysis.strengths && analysis.strengths.length > 0 && (
            <div className="p-4 bg-green-50 bg-green-900 rounded-lg">
              <p className="font-semibold text-slate-900 text-white mb-3">✅ Strengths</p>
              <ul className="space-y-1">
                {analysis.strengths.map((strength, idx) => (
                  <li key={idx} className="text-sm text-slate-700 text-green-200">
                    • {strength}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Weaknesses */}
          {analysis.weaknesses && analysis.weaknesses.length > 0 && (
            <div className="p-4 bg-red-50 bg-red-900 rounded-lg">
              <p className="font-semibold text-slate-900 text-white mb-3">⚠️ Weaknesses</p>
              <ul className="space-y-1">
                {analysis.weaknesses.map((weakness, idx) => (
                  <li key={idx} className="text-sm text-slate-700 text-red-200">
                    • {weakness}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Recommendations */}
          {analysis.recommendations && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900 text-white mb-4">
                💡 Recommendations
              </h3>

              {analysis.recommendations.shortTerm && analysis.recommendations.shortTerm.length > 0 && (
                <div className="mb-4 p-4 bg-cyan-50 bg-cyan-900 rounded-lg">
                  <p className="font-semibold text-slate-900 text-white mb-2">
                    Short-term (0-3 months)
                  </p>
                  <ul className="space-y-1">
                    {analysis.recommendations.shortTerm.map((rec, idx) => (
                      <li key={idx} className="text-sm text-slate-700 text-cyan-200">
                        • {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {analysis.recommendations.mediumTerm && analysis.recommendations.mediumTerm.length > 0 && (
                <div className="mb-4 p-4 bg-yellow-50 bg-yellow-900 rounded-lg">
                  <p className="font-semibold text-slate-900 text-white mb-2">
                    Medium-term (3-6 months)
                  </p>
                  <ul className="space-y-1">
                    {analysis.recommendations.mediumTerm.map((rec, idx) => (
                      <li key={idx} className="text-sm text-slate-700 text-yellow-200">
                        • {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {analysis.recommendations.longTerm && analysis.recommendations.longTerm.length > 0 && (
                <div className="p-4 bg-green-50 bg-green-900 rounded-lg">
                  <p className="font-semibold text-slate-900 text-white mb-2">
                    Long-term (6+ months)
                  </p>
                  <ul className="space-y-1">
                    {analysis.recommendations.longTerm.map((rec, idx) => (
                      <li key={idx} className="text-sm text-slate-700 text-green-200">
                        • {rec}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SkillGapAnalyzer;
