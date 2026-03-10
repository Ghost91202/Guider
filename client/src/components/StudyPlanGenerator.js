import React, { useState } from 'react';
import { FiCalendar, FiBookOpen, FiDownload } from 'react-icons/fi';

function StudyPlanGenerator() {
  const [step, setStep] = useState('input');
  const [targetRole, setTargetRole] = useState('');
  const [missingSkills, setMissingSkills] = useState('');
  const [weeklyHours, setWeeklyHours] = useState(15);
  const [learningStyle, setLearningStyle] = useState('Mixed');
  const [studyPlan, setStudyPlan] = useState(null);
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

  const learningStyles = ['Visual', 'Kinesthetic', 'Auditory', 'Reading-Writing', 'Mixed'];

  const generatePlan = async () => {
    if (!targetRole || !missingSkills) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');
    setStep('generating');

    try {
      const skillsArray = missingSkills.split(',').map(s => s.trim()).filter(s => s);

      const response = await fetch('http://localhost:5000/api/ai/generate-study-plan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          targetRole,
          missingSkills: skillsArray,
          weeklyHours,
          learningStyle
        })
      });

      if (!response.ok) {
        throw new Error(`Failed to generate study plan: ${response.statusText}`);
      }

      const data = await response.json();
      setStudyPlan(data.studyPlan);
      setStep('result');
    } catch (err) {
      console.error('Error generating study plan:', err);
      setError(err.message);
      setStep('input');
    } finally {
      setLoading(false);
    }
  };

  const downloadPlan = () => {
    const content = JSON.stringify(studyPlan, null, 2);
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(content));
    element.setAttribute('download', `${targetRole}-study-plan.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (step === 'input') {
    return (
      <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-6 max-w-2xl">
        <h2 className="text-2xl font-bold text-slate-900 text-white mb-6">
          📅 AI Study Plan Generator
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

          {/* Missing Skills */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
              Missing Skills (comma-separated) *
            </label>
            <textarea
              value={missingSkills}
              onChange={(e) => setMissingSkills(e.target.value)}
              placeholder="e.g., React, Node.js, Docker, System Design"
              className="w-full px-4 py-2 border border-slate-300 border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 bg-slate-700 text-white"
              rows="3"
            />
          </div>

          {/* Weekly Hours */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
              Study Time Per Week: {weeklyHours} hours
            </label>
            <input
              type="range"
              min="5"
              max="50"
              value={weeklyHours}
              onChange={(e) => setWeeklyHours(parseInt(e.target.value))}
              className="w-full"
            />
            <p className="text-xs text-slate-600 text-slate-400 mt-2">
              {weeklyHours < 10 ? 'Quick' : weeklyHours < 20 ? 'Balanced' : 'Intensive'} learning pace
            </p>
          </div>

          {/* Learning Style */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 text-slate-300 mb-2">
              Learning Style
            </label>
            <select
              value={learningStyle}
              onChange={(e) => setLearningStyle(e.target.value)}
              className="w-full px-4 py-2 border border-slate-300 border-slate-600 rounded-lg focus:ring-2 focus:ring-cyan-500 bg-slate-700 text-white"
            >
              {learningStyles.map(style => (
                <option key={style} value={style}>{style}</option>
              ))}
            </select>
          </div>

          {error && (
            <div className="p-3 bg-red-50 bg-red-900 border border-red-200 border-red-700 rounded-lg text-red-700 text-red-300">
              {error}
            </div>
          )}

          {/* Generate Button */}
          <button
            onClick={generatePlan}
            disabled={loading || !targetRole || !missingSkills}
            className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white py-3 rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 transition"
          >
            {loading ? 'Generating...' : 'Generate Study Plan'}
          </button>
        </div>
      </div>
    );
  }

  if (step === 'generating') {
    return (
      <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-12 text-center">
        <div className="animate-spin text-4xl mb-4">⌚</div>
        <h3 className="text-xl font-bold text-slate-900 text-white mb-2">
          Crafting Your Study Plan
        </h3>
        <p className="text-slate-600 text-slate-400">
          Personalizing a {weeklyHours}-hour/week study plan...
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white bg-slate-800 rounded-lg shadow-lg p-6 max-w-4xl">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-900 text-white">
          Your Personalized Study Plan
        </h2>
        <button
          onClick={() => {
            setStep('input');
            setStudyPlan(null);
          }}
          className="px-4 py-2 bg-slate-100 bg-slate-700 rounded-lg hover:bg-slate-200"
        >
          🔄 New Plan
        </button>
      </div>

      {studyPlan && (
        <div className="space-y-6">
          {/* Plan Overview */}
          <div className="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-900 dark:to-blue-900 p-4 rounded-lg">
            <p className="text-slate-900 text-white font-semibold">
              📊 Total Weeks: {studyPlan.totalWeeks}
            </p>
            <p className="text-slate-900 text-white mt-2">
              ⏱️ Total Estimated Hours: {studyPlan.totalEstimatedHours}
            </p>
          </div>

          {/* Weekly Breakdown */}
          {studyPlan.weeklyPlan && studyPlan.weeklyPlan.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-slate-900 text-white mb-4">
                📚 Weekly Breakdown
              </h3>
              <div className="space-y-4">
                {studyPlan.weeklyPlan.map((week, idx) => (
                  <div key={idx} className="border border-slate-200 border-slate-700 rounded-lg p-4">
                    <h4 className="font-bold text-slate-900 text-white mb-2">
                      Week {week.weekNumber}: {week.theme}
                    </h4>
                    {week.topics && week.topics.map((topic, tidx) => (
                      <div key={tidx} className="ml-4 py-2 border-l-2 border-cyan-300 pl-3">
                        <p className="font-semibold text-slate-900 text-white">
                          {topic.topic}
                        </p>
                        <p className="text-sm text-slate-600 text-slate-400">
                          {topic.description}
                        </p>
                        <p className="text-xs text-slate-500 text-slate-500 mt-1">
                          ⏱️ {topic.estimatedHours} hours
                        </p>
                      </div>
                    ))}
                    <p className="mt-3 text-sm font-semibold text-slate-700 text-slate-300">
                      📌 Goal: {week.weeklyGoal}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Download Button */}
          <button
            onClick={downloadPlan}
            className="w-full px-4 py-2 bg-cyan-600 text-white rounded-lg hover:bg-cyan-700 transition flex items-center justify-center gap-2"
          >
            <FiDownload size={20} />
            Download Plan
          </button>
        </div>
      )}
    </div>
  );
}

export default StudyPlanGenerator;
