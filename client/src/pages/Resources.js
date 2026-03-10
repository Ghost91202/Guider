import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiBookOpen,
  FiFileText,
  FiHelpCircle,
  FiDollarSign,
  FiArrowRight,
} from 'react-icons/fi';

function Resources() {
  const resources = [
    {
      id: 1,
      title: 'Career Tips',
      description: 'Learn proven strategies to accelerate your career growth and land better opportunities.',
      icon: <FiBookOpen className="text-4xl" />,
      link: '/career-tips',
      color: 'from-blue-500 to-blue-600',
    },
    {
      id: 2,
      title: 'Resume Guide',
      description: 'Create a compelling resume that gets noticed by recruiters with our expert tips.',
      icon: <FiFileText className="text-4xl" />,
      link: '/resume-guide',
      color: 'from-purple-500 to-purple-600',
    },
    {
      id: 3,
      title: 'Interview Preparation',
      description: 'Master interview techniques and prepare for your dream job interview.',
      icon: <FiHelpCircle className="text-4xl" />,
      link: '/interview-prep',
      color: 'from-green-500 to-green-600',
    },
    {
      id: 4,
      title: 'Salary Guide',
      description: 'Understand salary trends and negotiate your worth in the job market.',
      icon: <FiDollarSign className="text-4xl" />,
      link: '/salary-guide',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Career Resources</h1>
          <p className="text-xl text-cyan-100">
            Everything you need to succeed in your job search and career growth
          </p>
        </div>
      </div>

      {/* Resources Grid */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {resources.map((resource) => (
            <Link
              key={resource.id}
              to={resource.link}
              className="group bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg hover:border-cyan-200 transition"
            >
              <div className={`bg-gradient-to-r ${resource.color} text-white p-8 flex items-center justify-center min-h-40 group-hover:scale-105 transition`}>
                <div className="opacity-90 group-hover:opacity-100 transition">
                  {resource.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-slate-900 mb-2 group-hover:text-cyan-600 transition">
                  {resource.title}
                </h3>
                <p className="text-slate-600 mb-4">{resource.description}</p>
                <div className="flex items-center text-cyan-600 font-semibold group-hover:gap-3 transition gap-2">
                  Explore
                  <FiArrowRight className="text-lg" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Featured Content */}
      <div className="bg-white border-t border-slate-200 py-16">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
            Popular Articles
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              'How to Write a Cover Letter That Gets Results',
              'Top 10 In-Demand Skills for 2026',
              'Salary Negotiation: Know Your Worth',
              '5 Tips for Remote Job Success',
              'Building Your Professional Network',
              'Career Transition Guide',
            ].map((title, idx) => (
              <div
                key={idx}
                className="border border-slate-200 rounded-lg p-6 hover:shadow-lg hover:border-cyan-200 transition cursor-pointer group"
              >
                <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-cyan-600 transition">
                  {title}
                </h3>
                <p className="text-sm text-slate-600 mb-4">
                  Discover proven strategies to improve your career prospects.
                </p>
                <span className="text-sm text-cyan-600 font-semibold flex items-center gap-1 group-hover:gap-2 transition">
                  Read More
                  <FiArrowRight />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resources;
