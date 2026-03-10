import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FiPercent, FiTrendingDown, FiBook, FiTarget, FiArrowRight,
  FiCheck, FiX, FiAlertCircle
} from 'react-icons/fi';

function SkillGapAnalyzer() {
  const token = localStorage.getItem('token');
  const [selectedRole, setSelectedRole] = useState('Backend Developer');
  const [userSkills, setUserSkills] = useState([
    { skill: 'JavaScript', proficiency: 85 },
    { skill: 'Node.js', proficiency: 75 },
    { skill: 'SQL', proficiency: 70 }
  ]);
  const [newSkill, setNewSkill] = useState('');
  const [newProficiency, setNewProficiency] = useState(50);
  const [skillGapAnalysis, setSkillGapAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const roles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Data Scientist',
    'DevOps Engineer'
  ];

  const requiredSkillsByRole = {
    'Backend Developer': [
      { skill: 'Node.js', required: 85, importance: 'Critical' },
      { skill: 'Database Design', required: 80, importance: 'Critical' },
      { skill: 'SQL', required: 85, importance: 'Critical' },
      { skill: 'REST API', required: 90, importance: 'Critical' },
      { skill: 'System Design', required: 75, importance: 'High' },
      { skill: 'Docker', required: 70, importance: 'High' },
      { skill: 'Authentication', required: 75, importance: 'High' },
      { skill: 'Testing', required: 65, importance: 'Medium' }
    ],
    'Frontend Developer': [
      { skill: 'HTML', required: 80, importance: 'Critical' },
      { skill: 'CSS', required: 80, importance: 'Critical' },
      { skill: 'JavaScript', required: 90, importance: 'Critical' },
      { skill: 'React', required: 85, importance: 'High' },
      { skill: 'REST API', required: 70, importance: 'High' },
      { skill: 'Git', required: 70, importance: 'Medium' },
      { skill: 'Testing', required: 70, importance: 'Medium' },
      { skill: 'Performance', required: 65, importance: 'Medium' }
    ],
    'Full Stack Developer': [
      { skill: 'JavaScript', required: 90, importance: 'Critical' },
      { skill: 'React', required: 85, importance: 'Critical' },
      { skill: 'Node.js', required: 85, importance: 'Critical' },
      { skill: 'Database Design', required: 80, importance: 'Critical' },
      { skill: 'REST API', required: 85, importance: 'Critical' },
      { skill: 'HTML/CSS', required: 80, importance: 'High' },
      { skill: 'DevOps', required: 60, importance: 'Medium' }
    ],
    'Data Scientist': [
      { skill: 'Python', required: 85, importance: 'Critical' },
      { skill: 'Statistics', required: 80, importance: 'Critical' },
      { skill: 'SQL', required: 75, importance: 'Critical' },
      { skill: 'Machine Learning', required: 80, importance: 'Critical' },
      { skill: 'Data Visualization', required: 70, importance: 'High' },
      { skill: 'Deep Learning', required: 65, importance: 'Medium' }
    ],
    'DevOps Engineer': [
      { skill: 'Linux', required: 85, importance: 'Critical' },
      { skill: 'Docker', required: 85, importance: 'Critical' },
      { skill: 'Kubernetes', required: 80, importance: 'Critical' },
      { skill: 'CI/CD', required: 80, importance: 'Critical' },
      { skill: 'AWS', required: 75, importance: 'High' },
      { skill: 'Networking', required: 70, importance: 'High' }
    ]
  };

  const analyzeGap = async () => {
    try {
      setLoading(true);
      // Simulation of backend call
      const requiredSkills = requiredSkillsByRole[selectedRole] || [];
      const userSkillMap = new Map(userSkills.map(s => [s.skill, s.proficiency]));

      const missing = requiredSkills.filter(
        rs => !userSkillMap.has(rs.skill) || (userSkillMap.get(rs.skill) || 0) < rs.required
      );

      const matched = requiredSkills.filter(
        rs =>
          userSkillMap.has(rs.skill) && (userSkillMap.get(rs.skill) || 0) >= rs.required
      );

      const matchPercentage = Math.round((matched.length / requiredSkills.length) * 100);

      setSkillGapAnalysis({
        targetRole: selectedRole,
        matchPercentage,
        userSkills: requiredSkills.map(rs => ({
          ...rs,
          userProficiency: userSkillMap.get(rs.skill) || 0
        })),
        missingSkills: missing,
        matchedSkills: matched,
        recommendations: [
          `Focus on ${missing.length} missing critical skills`,
          'Complete at least 40 hours of focused learning',
          'Build projects that use these skills',
          'Practice problem-solving with these technologies'
        ]
      });
    } catch (err) {
      console.error('Error analyzing skill gap:', err);
    } finally {
      setLoading(false);
    }
  };

  const addSkill = () => {
    if (newSkill.trim()) {
      setUserSkills([...userSkills, { skill: newSkill, proficiency: newProficiency }]);
      setNewSkill('');
      setNewProficiency(50);
    }
  };

  const removeSkill = (skillName) => {
    setUserSkills(userSkills.filter(s => s.skill !== skillName));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2 flex items-center gap-3">
            <FiPercent className="text-red-600" />
            Skill Gap Analyzer
          </h1>
          <p className="text-slate-600">
            Identify missing skills for your target role and get personalized learning recommendations
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Input */}
          <div className="lg:col-span-1 space-y-6">
            {/* Role Selection */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <label className="block text-sm font-bold text-slate-700 mb-3">
                Target Role
              </label>
              <select
                value={selectedRole}
                onChange={(e) => {
                  setSelectedRole(e.target.value);
                  setSkillGapAnalysis(null);
                }}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 mb-4"
              >
                {roles.map(role => (
                  <option key={role} value={role}>
                    {role}
                  </option>
                ))}
              </select>
              <button
                onClick={analyzeGap}
                disabled={loading || userSkills.length === 0}
                className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition font-medium disabled:opacity-50"
              >
                {loading ? 'Analyzing...' : 'Analyze Gap'}
              </button>
            </div>

            {/* Skills Input */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="font-bold text-slate-900 mb-4">Your Current Skills</h3>

              {/* Add New Skill */}
              <div className="mb-4 p-4 bg-slate-50 rounded-lg">
                <input
                  type="text"
                  placeholder="Skill name"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                />
                <div className="mb-2">
                  <label className="text-xs text-slate-600">
                    Proficiency: {newProficiency}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={newProficiency}
                    onChange={(e) => setNewProficiency(Number(e.target.value))}
                    className="w-full"
                  />
                </div>
                <button
                  onClick={addSkill}
                  className="w-full bg-cyan-600 text-white py-1 rounded text-sm hover:bg-cyan-700 transition"
                >
                  Add Skill
                </button>
              </div>

              {/* Skills List */}
              <div className="space-y-2">
                {userSkills.map((skill, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 rounded">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{skill.skill}</p>
                      <div className="w-20 bg-slate-200 rounded h-1 mt-1">
                        <div
                          className="bg-red-600 h-1 rounded"
                          style={{ width: `${skill.proficiency}%` }}
                        ></div>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{skill.proficiency}%</p>
                    </div>
                    <button
                      onClick={() => removeSkill(skill.skill)}
                      className="ml-2 text-red-600 hover:text-red-700"
                    >
                      <FiX />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Analysis */}
          <div className="lg:col-span-2">
            {skillGapAnalysis ? (
              <div className="space-y-6">
                {/* Match Percentage */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-slate-600 text-sm mb-2">Skill Match</p>
                      <div className="relative w-40 h-40 mx-auto">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="80"
                            cy="80"
                            r="70"
                            fill="none"
                            stroke="#e5e7eb"
                            strokeWidth="8"
                          />
                          <circle
                            cx="80"
                            cy="80"
                            r="70"
                            fill="none"
                            stroke="#dc2626"
                            strokeWidth="8"
                            strokeDasharray={`${(skillGapAnalysis.matchPercentage / 100) * 440} 440`}
                          />
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-center">
                            <p className="text-4xl font-bold text-slate-900">
                              {skillGapAnalysis.matchPercentage}%
                            </p>
                            <p className="text-xs text-slate-600">Match</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col justify-center">
                      <div className="mb-4">
                        <p className="text-sm font-semibold text-green-600 flex items-center gap-2">
                          <FiCheck size={18} /> Matched Skills
                        </p>
                        <p className="text-2xl font-bold text-slate-900">
                          {skillGapAnalysis.matchedSkills.length}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-red-600 flex items-center gap-2">
                          <FiTrendingDown size={18} /> Missing Skills
                        </p>
                        <p className="text-2xl font-bold text-slate-900">
                          {skillGapAnalysis.missingSkills.length}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Matched Skills */}
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <FiCheck className="text-green-600" /> Matched Skills
                  </h3>
                  <div className="space-y-3">
                    {skillGapAnalysis.matchedSkills.map((skill, idx) => (
                      <div key={idx} className="border border-green-200 rounded-lg p-3 bg-green-50">
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-medium text-slate-900">{skill.skill}</p>
                          <span className="text-xs bg-green-600 text-white px-2 py-1 rounded">
                            {skill.importance}
                          </span>
                        </div>
                        <div className="flex gap-4">
                          <div className="flex-1">
                            <p className="text-xs text-slate-600">Your Level</p>
                            <div className="w-full bg-slate-200 rounded h-2 mt-1">
                              <div
                                className="bg-green-600 h-2 rounded"
                                style={{
                                  width: `${skill.userProficiency}%`
                                }}
                              ></div>
                            </div>
                            <p className="text-xs text-slate-700 mt-1">{skill.userProficiency}%</p>
                          </div>
                          <div className="flex-1">
                            <p className="text-xs text-slate-600">Required</p>
                            <div className="w-full bg-slate-200 rounded h-2 mt-1">
                              <div
                                className="bg-green-600 h-2 rounded"
                                style={{ width: `${skill.required}%` }}
                              ></div>
                            </div>
                            <p className="text-xs text-slate-700 mt-1">{skill.required}%</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Missing Skills */}
                {skillGapAnalysis.missingSkills.length > 0 && (
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <FiX className="text-red-600" /> Missing Skills
                    </h3>
                    <div className="space-y-3">
                      {skillGapAnalysis.missingSkills.map((skill, idx) => (
                        <div key={idx} className="border border-red-200 rounded-lg p-3 bg-red-50">
                          <div className="flex items-center justify-between mb-2">
                            <p className="font-medium text-slate-900">{skill.skill}</p>
                            <span className={`text-xs px-2 py-1 rounded ${
                              skill.importance === 'Critical'
                                ? 'bg-red-600 text-white'
                                : skill.importance === 'High'
                                  ? 'bg-orange-600 text-white'
                                  : 'bg-yellow-600 text-white'
                            }`}>
                              {skill.importance}
                            </span>
                          </div>
                          <div className="bg-white rounded p-2 mb-2">
                            <p className="text-xs text-slate-700">
                              <span className="font-semibold">Required:</span> {skill.required}%
                            </p>
                          </div>
                          <button className="w-full text-sm text-red-600 hover:text-red-700 font-medium flex items-center justify-center gap-1">
                            <FiBook size={14} /> Find Resources
                            <FiArrowRight size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommendations */}
                <div className="bg-cyan-50 border border-cyan-200 rounded-lg p-6">
                  <h3 className="text-lg font-bold text-cyan-900 mb-4 flex items-center gap-2">
                    <FiTarget /> Recommendations
                  </h3>
                  <ul className="space-y-2">
                    {skillGapAnalysis.recommendations.map((rec, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-cyan-800">
                        <span className="font-bold flex-shrink-0 mt-1">→</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center flex items-center justify-center min-h-96">
                <div>
                  <FiPercent className="text-4xl text-slate-400 mx-auto mb-4" />
                  <p className="text-slate-600">
                    Add your skills and click "Analyze Gap" to get started
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SkillGapAnalyzer;
