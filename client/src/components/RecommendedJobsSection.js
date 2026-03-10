import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiMapPin, FiDollarSign, FiTrendingUp } from 'react-icons/fi';

export default function RecommendedJobsSection({ recommendedJobs, title = 'Similar Jobs' }) {
  if (!recommendedJobs || recommendedJobs.length === 0) {
    return null;
  }

  const getMatchColor = (score) => {
    if (score >= 85) return 'text-green-600';
    if (score >= 70) return 'text-cyan-600';
    if (score >= 55) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getMatchBg = (score) => {
    if (score >= 85) return 'bg-green-50';
    if (score >= 70) return 'bg-cyan-50';
    if (score >= 55) return 'bg-yellow-50';
    return 'bg-orange-50';
  };

  return (
    <section className="mt-16">
      <h2 className="text-2xl font-bold text-slate-900 mb-8">{title}</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {recommendedJobs.map((job) => {
          const compatibility = job.compatibility || job.similarityScore || 0;
          const score = typeof compatibility === 'object' ? compatibility.overallScore : compatibility;

          return (
            <Link
              key={job._id || job.id}
              to={`/job/${job._id || job.id}`}
              className="group bg-white border border-slate-200 rounded-lg p-6 hover:border-slate-400 hover:shadow-lg transition"
            >
              {/* Header with Badge */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 group-hover:text-cyan-600 transition line-clamp-2">
                    {job.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {typeof job.company === 'string' ? job.company : job.company?.name}
                  </p>
                </div>

                {/* Match Score Badge */}
                {score && (
                  <div className={`flex-shrink-0 ml-3 text-center px-3 py-1 rounded-lg ${getMatchBg(score)}`}>
                    <div className={`text-sm font-bold ${getMatchColor(score)}`}>{score}%</div>
                    <div className="text-xs text-slate-600">Match</div>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-slate-600 text-sm">
                  <FiMapPin className="text-lg flex-shrink-0" />
                  <span>{job.location || 'Remote'}</span>
                </div>
                {job.salary && (
                  <div className="flex items-center gap-2 text-slate-600 text-sm">
                    <FiDollarSign className="text-lg flex-shrink-0" />
                    <span>{job.salary}</span>
                  </div>
                )}
              </div>

              {/* Description */}
              {job.description && (
                <p className="text-sm text-slate-600 line-clamp-2 mb-4">
                  {job.description}
                </p>
              )}

              {/* Skills */}
              {job.skills && (
                <div className="flex flex-wrap gap-1 mb-4">
                  {(Array.isArray(job.skills)
                    ? job.skills
                    : job.skills.split(',').map(s => s.trim())
                  )
                    .slice(0, 3)
                    .map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-slate-100 text-slate-700 px-2 py-1 rounded"
                      >
                        {skill}
                      </span>
                    ))}
                </div>
              )}

              {/* CTA */}
              <div className="flex items-center gap-2 text-cyan-600 font-medium text-sm group-hover:gap-3 transition">
                View Job
                <FiArrowRight className="flex-shrink-0" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
