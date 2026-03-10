import React from 'react';
import { FiCheck, FiAlertCircle, FiTrendingUp } from 'react-icons/fi';
import { calculateJobCompatibility, getScoreColor, getScoreBgColor } from '../utils/jobCompatibility';

export default function JobCompatibilityCard({ candidateProfile, jobData }) {
  if (!candidateProfile || !jobData) {
    return null;
  }

  const compatibility = calculateJobCompatibility(candidateProfile, jobData);
  const { overallScore, skillsMatch, experienceMatch, locationMatch, missingSkills, message } = compatibility;

  const scoreColor = getScoreColor(overallScore);
  const scoreBgColor = getScoreBgColor(overallScore);

  const MatchBar = ({ label, score }) => (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-slate-700">{label}</span>
        <span className="text-sm font-bold text-slate-900">{score}%</span>
      </div>
      <div className="w-full bg-slate-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${
            score >= 85
              ? 'bg-green-500'
              : score >= 70
              ? 'bg-cyan-500'
              : score >= 55
              ? 'bg-yellow-500'
              : 'bg-orange-500'
          }`}
          style={{ width: `${score}%` }}
        ></div>
      </div>
    </div>
  );

  return (
    <div className={`border rounded-lg p-6 ${scoreBgColor}`}>
      {/* Header with Score */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-900 mb-2">Job Compatibility</h3>
          <p className="text-sm text-slate-600">{message}</p>
        </div>
        <div className="text-right">
          <div className={`text-4xl font-bold ${scoreColor}`}>{overallScore}%</div>
          <div className="text-xs text-slate-600 mt-1">Match Score</div>
        </div>
      </div>

      {/* Match Breakdown */}
      <div className="bg-white bg-opacity-60 rounded-lg p-4 mb-6">
        <MatchBar label="Skills Match" score={skillsMatch} />
        <MatchBar label="Experience Match" score={experienceMatch} />
        <MatchBar label="Location Match" score={locationMatch} />
      </div>

      {/* Missing Skills */}
      {missingSkills.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <FiAlertCircle className="text-orange-600" />
            <h4 className="font-semibold text-slate-900">Missing Skills to Improve Match</h4>
          </div>
          <div className="flex flex-wrap gap-2">
            {missingSkills.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-white text-orange-700 text-sm rounded-full border border-orange-200"
              >
                {skill}
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-600 mt-3">
            Learn these skills to improve your match score and chances of getting hired.
          </p>
        </div>
      )}

      {/* Positive Signals */}
      {overallScore >= 70 && (
        <div className="bg-white bg-opacity-60 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <FiCheck className="text-green-600" />
            <h4 className="font-semibold text-slate-900">Why You're a Good Fit</h4>
          </div>
          <ul className="text-sm text-slate-700 space-y-2">
            {skillsMatch >= 70 && (
              <li>✓ Your skills align well with the job requirements</li>
            )}
            {experienceMatch >= 70 && (
              <li>✓ You have relevant experience for this role</li>
            )}
            {locationMatch >= 70 && (
              <li>✓ Your location preference matches the job</li>
            )}
          </ul>
        </div>
      )}

      {/* Call to Action */}
      <div className="mt-6 pt-6 border-t border-slate-300 border-opacity-30">
        <button className="w-full px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition font-medium text-sm flex items-center justify-center gap-2">
          <FiTrendingUp />
          Apply Now
        </button>
      </div>
    </div>
  );
}
