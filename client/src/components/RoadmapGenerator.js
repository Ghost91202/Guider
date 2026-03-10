import React, { useState } from 'react';
import { FiArrowRight, FiDownload, FiRefreshCw, FiCheckCircle } from 'react-icons/fi';

function RoadmapGenerator() {
  const [step, setStep] = useState('input'); // input, generating, result
  const [targetRole, setTargetRole] = useState('');
  const [skillLevel, setSkillLevel] = useState('Beginner');
  const [timeline, setTimeline] = useState('6 months');
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const token = localStorage.getItem('token');

  const jobRoles = [
    'Backend Developer',
    'Frontend Developer',
    'Full Stack Developer',
    'Data Scientist',
    'DevOps Engineer',
    'Mobile Developer',
    'Cloud Architect',
    'Machine Learning Engineer'
  ];

  const skillLevels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];
  const timelines = ['3 months', '6 months', '1 year', '2 years'];

  const generateRoadmap = async () => {
    if (!targetRole) {
      setError('Please select a target role');
      return;
    }

    setLoading(true);
    setError('');
    setStep('generating');

    try {
      const response = await fetch('http://localhost:5000/api/ai/generate-roadmap', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          targetRole,
          skillLevel,
          timeline
        })
      });

      if (!response.ok) {
        throw new Error(`Failed to generate roadmap: ${response.statusText}`);
      }

      const data = await response.json();
      setRoadmap(data.roadmap);
      setStep('result');
    } catch (err) {
      console.error('Error generating roadmap:', err);
      setError(err.message);
      setStep('input');
    } finally {
      setLoading(false);
    }
  };

  const downloadRoadmap = () => {
    const content = JSON.stringify(roadmap, null, 2);
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `${targetRole}-roadmap.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (step === 'input') {
    return (
      <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-6 max-w-2xl">
        <h2 className="text-2xl font-bold text-slate-900 text-white mb-6">
          🗺️ AI Career Roadmap Generator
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

          {/* Skill Level */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
              Current Skill Level
            </label>
            <div className="grid grid-cols-2 gap-3">
              {skillLevels.map(level => (
                <button
                  key={level}
                  onClick={() => setSkillLevel(level)}
                  className={`p-3 rounded-lg border-2 transition ${
                    skillLevel === level
                      ? 'border-cyan-500 bg-cyan-50 bg-cyan-900'
                      : 'border-slate-200 border-slate-600 hover:border-cyan-300'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
              Preferred Timeline
            </label>
            <div className="grid grid-cols-2 gap-3">
              {timelines.map(t => (
                <button
                  key={t}
                  onClick={() => setTimeline(t)}
                  className={`p-3 rounded-lg border-2 transition ${
                    timeline === t
                      ? 'border-cyan-500 bg-cyan-50 bg-cyan-900'
                      : 'border-slate-200 border-slate-600 hover:border-cyan-300'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          {error && (
            <div className="p-3 bg-red-50 bg-red-900 border border-red-200 border-red-700 rounded-lg text-red-700 text-red-300">
              {error}
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={generateRoadmap}
            disabled={loading || !targetRole}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 transition flex items-center justify-center gap-2"
          >
            <FiRefreshCw size={20} />
            {loading ? 'Generating...' : 'Generate Roadmap'}
          </button>
        </div>
      </div>
    );
  }

  if (step === 'generating') {
    return (
      <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-12 text-center">
        <div className="animate-spin text-4xl mb-4">⚙️</div>
        <h3 className="text-xl font-bold text-slate-900 text-white mb-2">
          Generating Your Career Roadmap
        </h3>
        <p className="text-slate-600 text-slate-400">
          Our AI is crafting a personalized roadmap for {targetRole}...
        </p>
        <div className="mt-6 w-full bg-slate-200 bg-slate-700 rounded-full h-2">
          <div className="bg-cyan-600 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900 text-white">
          {targetRole} - Career Roadmap
        </h2>
        <button
          onClick={() => {
            setStep('input');
            setRoadmap(null);
            setTargetRole('');
          }}
          className="px-4 py-2 bg-slate-100 bg-slate-700 rounded-lg hover:bg-slate-200 transition"
        >
          <FiRefreshCw size={20} />
        </button>
      </div>

      {roadmap && (
        <div className="space-y-6">
          {/* Learning Stages */}
          {roadmap.learningStages && roadmap.learningStages.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900 text-white mb-4">
                📚 Learning Stages
              </h3>
              <div className="space-y-4">
                {roadmap.learningStages.map((stage, idx) => (
                  <div key={idx} className="border-l-4 border-cyan-500 pl-4 py-2">
                    <h4 className="font-bold text-slate-900 text-white">
                      Stage {stage.stageNumber}: {stage.stageName}
                    </h4>
                    <p className="text-sm text-slate-600 text-slate-400 mt-1">
                      Duration: {stage.duration} | Estimated Hours: {stage.estimatedHours}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {stage.skills && stage.skills.map((skill, sidx) => (
                        <span key={sidx} className="px-2 py-1 bg-cyan-100 bg-cyan-900 text-cyan-800 text-cyan-200 text-xs rounded">
                          {skill.skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Required Technologies */}
          {roadmap.requiredTechnologies && roadmap.requiredTechnologies.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900 text-white mb-4">
                🛠️ Required Technologies
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {roadmap.requiredTechnologies.map((tech, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 bg-slate-700 rounded-lg">
                    <p className="font-semibold text-slate-900 text-white">{tech.tech}</p>
                    <p className="text-sm text-slate-600 text-slate-400">
                      Level: {tech.skillLevel} | {tech.priority}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Interview Topics */}
          {roadmap.interviewPreparationTopics && roadmap.interviewPreparationTopics.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900 text-white mb-4">
                🎯 Interview Preparation Topics
              </h3>
              <div className="space-y-2">
                {roadmap.interviewPreparationTopics.map((topic, idx) => (
                  <div key={idx} className="p-3 bg-purple-50 bg-purple-900 rounded-lg">
                    <p className="font-semibold text-slate-900 text-white">{topic.topic}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {topic.subtopics && topic.subtopics.map((sub, sidx) => (
                        <span key={sidx} className="text-xs bg-purple-100 bg-purple-800 px-2 py-1 rounded">
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Summary */}
          <div className="bg-cyan-50 bg-cyan-900 p-4 rounded-lg border border-cyan-200 border-cyan-800">
            <p className="text-slate-900 text-white">
              <span className="font-semibold">Total Estimated Hours:</span> {roadmap.estimatedTotalHours || 'TBD'}
            </p>
            <p className="text-slate-900 text-white mt-2">
              <span className="font-semibold">Completion Estimate:</span> {roadmap.completionEstimate || 'TBD'}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button
              onClick={downloadRoadmap}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2"
            >
              <FiDownload size={20} />
              Download Roadmap
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default RoadmapGenerator;
