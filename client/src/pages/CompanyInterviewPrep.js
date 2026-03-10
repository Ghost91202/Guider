import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiBriefcase, FiArrowRight, FiBook, FiCheckCircle, FiUsers, FiStar } from 'react-icons/fi';

function CompanyInterviewPrep() {
  const [selectedCompany, setSelectedCompany] = useState(0);
  const [loading, setLoading] = useState(false);

  const companies = [
    {
      id: 1,
      name: 'Google',
      logo: '🔍',
      description: 'Search and AI leader',
      interviewProcess: [
        {
          stage: 1,
          name: 'Phone Screen',
          duration: '30-45 mins',
          focus: 'Data Structures & Algorithms'
        },
        {
          stage: 2,
          name: 'Technical Round 1',
          duration: '45-60 mins',
          focus: 'Problem Solving & Coding'
        },
        {
          stage: 3,
          name: 'Technical Round 2',
          duration: '45-60 mins',
          focus: 'System Design'
        },
        {
          stage: 4,
          name: 'Behavioral Round',
          duration: '30-45 mins',
          focus: 'Communication & Culture Fit'
        }
      ],
      commonQuestions: [
        'Design YouTube',
        'Design Instagram',
        'Two Sum Problem',
        'Merge K Sorted Lists',
        'Tell me about yourself'
      ],
      tips: [
        'Practice Data Structures thoroughly',
        'Master System Design patterns',
        'Communicate your thinking clearly',
        'Ask clarifying questions',
        'Discuss trade-offs and optimizations'
      ],
      topics: [
        'Arrays & Strings',
        'Trees & Graphs',
        'Dynamic Programming',
        'System Design',
        'Behavioral'
      ]
    },
    {
      id: 2,
      name: 'Amazon',
      logo: '📦',
      description: 'Cloud and E-commerce',
      interviewProcess: [
        {
          stage: 1,
          name: 'Online Assessment',
          duration: '90 mins',
          focus: 'Coding Problems'
        },
        {
          stage: 2,
          name: 'Technical Round 1',
          duration: '60 mins',
          focus: 'Algorithms & Data Structures'
        },
        {
          stage: 3,
          name: 'Technical Round 2',
          duration: '60 mins',
          focus: 'System Design'
        },
        {
          stage: 4,
          name: 'Behavioral Round',
          duration: '60 mins',
          focus: 'Leadership Principles'
        }
      ],
      commonQuestions: [
        'Two Sum',
        'Merge Sorted Arrays',
        'Design Amazon Shopping Cart',
        'Tell me about a challenge',
        'How do you handle conflict'
      ],
      tips: [
        'Know Amazons Leadership Principles',
        'Use STAR method for behavioral',
        'Focus on scalability',
        'Practice medium-level problems',
        'Discuss AWS services when relevant'
      ],
      topics: [
        'Sorting & Searching',
        'Hash Tables',
        'Trees',
        'System Design',
        'Behavioral (STAR)'
      ]
    },
    {
      id: 3,
      name: 'Microsoft',
      logo: '🪟',
      description: 'Software and Cloud',
      interviewProcess: [
        {
          stage: 1,
          name: 'Initial Screening',
          duration: '45 mins',
          focus: 'Technical Knowledge'
        },
        {
          stage: 2,
          name: 'Coding Interview',
          duration: '60 mins',
          focus: 'Problem Solving'
        },
        {
          stage: 3,
          name: 'Architecture Round',
          duration: '60 mins',
          focus: 'System Design'
        },
        {
          stage: 4,
          name: 'Final Behavioral',
          duration: '60 mins',
          focus: 'Culture & Values'
        }
      ],
      commonQuestions: [
        'Reverse a String',
        'Palindrome Check',
        'Design Azure Storage',
        'Tell me about your projects',
        'How do you stay updated'
      ],
      tips: [
        'Deep dive into Microsoft products',
        'Practice realistic coding problems',
        'Understand cloud architecture',
        'Show continuous learning',
        'Demonstrate teamwork'
      ],
      topics: [
        'Strings & Arrays',
        'Sorting',
        'System Design',
        'Cloud (Azure)',
        'Behavioral'
      ]
    }
  ];

  const company = companies[selectedCompany];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2 flex items-center gap-3">
            <FiBriefcase className="text-cyan-600" />
            Company Interview Guides
          </h1>
          <p className="text-slate-600">
            Learn specific interview processes and focus areas for top tech companies
          </p>
        </div>

        {/* Company Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {companies.map((comp, idx) => (
            <button
              key={comp.id}
              onClick={() => setSelectedCompany(idx)}
              className={`p-6 rounded-lg border-2 transition ${
                selectedCompany === idx
                  ? 'border-cyan-600 bg-cyan-50'
                  : 'border-slate-200 bg-white hover:border-cyan-300'
              }`}
            >
              <div className="text-4xl mb-3">{comp.logo}</div>
              <h3 className="text-lg font-bold text-slate-900">{comp.name}</h3>
              <p className="text-sm text-slate-600 mt-1">{comp.description}</p>
            </button>
          ))}
        </div>

        {/* Company Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Overview */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md overflow-hidden sticky top-8">
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 text-white">
                <div className="text-6xl mb-4">{company.logo}</div>
                <h2 className="text-2xl font-bold mb-2">{company.name}</h2>
                <p className="text-cyan-100">{company.description}</p>
              </div>

              <div className="p-6">
                <h3 className="font-bold text-slate-900 mb-4">Key Focus Areas</h3>
                <div className="space-y-2">
                  {company.topics.map((topic, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 text-slate-700 text-sm"
                    >
                      <FiCheckCircle className="text-green-600 flex-shrink-0" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="lg:col-span-2 space-y-6">
            {/* Interview Process */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Interview Process</h3>
              <div className="space-y-3">
                {company.interviewProcess.map((stage, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-10 w-10 rounded-full bg-cyan-100 text-cyan-600 font-bold">
                        {stage.stage}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900">{stage.name}</h4>
                      <p className="text-sm text-slate-600 mt-1">
                        ⏱️ {stage.duration} | 📚 {stage.focus}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Questions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Common Interview Questions</h3>
              <div className="space-y-2">
                {company.commonQuestions.map((q, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-3 bg-slate-50 rounded">
                    <span className="text-cyan-600 font-bold flex-shrink-0">Q{idx + 1}.</span>
                    <span className="text-slate-700">{q}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interview Tips */}
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg border border-yellow-200 p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <FiStar className="text-yellow-600" /> Interview Tips
              </h3>
              <ul className="space-y-3">
                {company.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-slate-700">
                    <span className="text-yellow-600 font-bold flex-shrink-0 mt-1">•</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA */}
            <button className="w-full bg-cyan-600 text-white py-4 rounded-lg hover:bg-cyan-700 transition font-bold flex items-center justify-center gap-2">
              <FiBook size={20} />
              Start {company.name} Interview Prep
              <FiArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompanyInterviewPrep;
