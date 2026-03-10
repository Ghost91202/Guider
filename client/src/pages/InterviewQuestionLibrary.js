import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FiSearch, FiFilter, FiBook, FiChevronDown, FiCheck,
  FiX, FiCopy, FiThumbsUp, FiHelpCircle, FiArrowRight
} from 'react-icons/fi';

function InterviewQuestionLibrary() {
  const [questions, setQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('Technical Interview Questions');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedQuestion, setExpandedQuestion] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [showSampleAnswer, setShowSampleAnswer] = useState({});

  const categories = [
    'Technical Interview Questions',
    'HR Interview Questions',
    'Behavioral Interview Questions',
    'System Design Questions',
    'Situational Questions'
  ];

  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];

  // Sample question data
  const sampleQuestions = [
    {
      _id: '1',
      question: 'What are the main differences between var, let, and const in JavaScript?',
      category: 'Technical Interview Questions',
      difficulty: 'Easy',
      roleApplicability: ['Frontend Developer', 'Full Stack Developer'],
      sampleAnswer:
        'var has function scope, let and const have block scope. var can be redeclared, let and const cannot. const cannot be reassigned but let can.',
      keyPoints: [
        'var has function scope',
        'let and const have block scope',
        'const is for immutable references',
        'Hoisting behavior differs'
      ],
      tips: [
        'Always use const by default',
        'Use let when you need to reassign',
        'Avoid var in modern JavaScript'
      ],
      commonMistakes: [
        'Confusing block and function scope',
        'Forgetting about hoisting',
        'Using var in modern code'
      ],
      followUpQuestions: [
        'How does hoisting work with var, let, and const?',
        'What is the Temporal Dead Zone?'
      ],
      resources: [
        { title: 'MDN - var, let, const', type: 'article' },
        { title: 'JavaScript ES6 Scope Tutorial', type: 'video' }
      ],
      company: 'General'
    },
    {
      _id: '2',
      question: 'Tell me about a time you had to deal with a difficult team member.',
      category: 'Behavioral Interview Questions',
      difficulty: 'Medium',
      roleApplicability: ['All'],
      sampleAnswer:
        'Use the STAR method: Situation, Task, Action, Result. Describe a specific scenario where you handled conflict professionally.',
      keyPoints: [
        'Use STAR method',
        'Show empathy and professionalism',
        'Focus on resolution',
        'Highlight learning'
      ],
      tips: [
        'Be specific about the situation',
        'Show emotional intelligence',
        'Focus on what you learned',
        'Avoid blaming others'
      ],
      commonMistakes: [
        'Being too negative about the person',
        'Lacking specific details',
        'Not showing your role in resolution'
      ],
      followUpQuestions: [
        'How would you handle this situation differently now?',
        'What did you learn from this experience?'
      ],
      resources: [
        { title: 'STAR Method Guide', type: 'article' },
        { title: 'Behavioral Interview Tips', type: 'video' }
      ],
      company: 'General'
    },
    {
      _id: '3',
      question: 'Design a system to count the number of visitors on a webpage in real-time.',
      category: 'System Design Questions',
      difficulty: 'Hard',
      roleApplicability: ['Backend Developer', 'Full Stack Developer'],
      sampleAnswer:
        'Use a distributed counter with caching layer, real-time WebSocket connection, and analytics database. Implement sharding for scalability.',
      keyPoints: [
        'Distributed systems',
        'Real-time updates',
        'Caching strategies',
        'Scalability'
      ],
      tips: [
        'Ask clarifying questions',
        'Consider edge cases',
        'Discuss trade-offs',
        'Think about scale'
      ],
      commonMistakes: [
        'Overcomplicating the design',
        'Not considering scalability',
        'Missing real-time requirements'
      ],
      followUpQuestions: [
        'How would you handle 1 million concurrent users?',
        'What about data consistency?'
      ],
      resources: [
        { title: 'System Design Interview', type: 'course' },
        { title: 'Designing Data-Intensive Applications', type: 'book' }
      ],
      company: 'General'
    },
    {
      _id: '4',
      question: 'Why do you want to leave your current job?',
      category: 'HR Interview Questions',
      difficulty: 'Medium',
      roleApplicability: ['All'],
      sampleAnswer:
        'Focus on growth opportunities, new challenges, or alignment with your career goals. Be positive and forward-looking.',
      keyPoints: [
        'Be positive',
        'Focus on future',
        'Show career growth',
        'Avoid negativity'
      ],
      tips: [
        'Never speak badly of current employer',
        'Focus on what you want, not what you are leaving',
        'Be honest but diplomatic'
      ],
      commonMistakes: [
        'Criticizing previous employer',
        'Appearing desperate',
        'Contradicting job description'
      ],
      followUpQuestions: [
        'What kind of role are you looking for?',
        'What will success look like in this role?'
      ],
      resources: [
        { title: 'How to Answer HR Questions', type: 'article' },
        { title: 'HR Interview Training', type: 'video' }
      ],
      company: 'General'
    }
  ];

  useEffect(() => {
    filterQuestions();
  }, [selectedCategory, selectedDifficulty, searchTerm]);

  const filterQuestions = () => {
    let filtered = sampleQuestions;

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(q => q.category === selectedCategory);
    }

    // Filter by difficulty
    if (selectedDifficulty !== 'All') {
      filtered = filtered.filter(q => q.difficulty === selectedDifficulty);
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(
        q =>
          q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
          q.keyPoints.some(kp => kp.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredQuestions(filtered);
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            Interview Question Library
          </h1>
          <p className="text-slate-600">
            Master common interview questions with sample answers and tips
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              >
                {difficulties.map(diff => (
                  <option key={diff} value={diff}>
                    {diff}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Results count */}
          <div className="mt-4 text-sm text-slate-600">
            Found {filteredQuestions.length} question{filteredQuestions.length !== 1 ? 's' : ''}
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.map(question => (
            <div key={question._id} className="bg-white rounded-lg shadow-md overflow-hidden">
              {/* Question Header */}
              <button
                onClick={() =>
                  setExpandedQuestion(
                    expandedQuestion === question._id ? null : question._id
                  )
                }
                className="w-full p-6 text-left hover:bg-cyan-50 transition flex items-start justify-between"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`text-xs font-bold px-2 py-1 rounded ${
                        question.difficulty === 'Easy'
                          ? 'bg-green-100 text-green-700'
                          : question.difficulty === 'Medium'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {question.difficulty}
                    </span>
                    <span className="text-xs font-medium px-2 py-1 rounded bg-cyan-100 text-cyan-700">
                      {question.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">
                    {question.question}
                  </h3>
                </div>
                <FiChevronDown
                  className={`ml-4 text-slate-400 transition transform ${
                    expandedQuestion === question._id ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {/* Expanded Content */}
              {expandedQuestion === question._id && (
                <div className="border-t border-slate-200 p-6 bg-slate-50">
                  {/* Sample Answer */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold text-slate-900">Sample Answer</h4>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(question.sampleAnswer);
                          alert('Copied to clipboard!');
                        }}
                        className="flex items-center gap-1 text-sm text-cyan-600 hover:text-cyan-700"
                      >
                        <FiCopy size={16} /> Copy
                      </button>
                    </div>
                    <div className="bg-white rounded border border-slate-300 p-4 text-slate-700">
                      {question.sampleAnswer}
                    </div>
                  </div>

                  {/* Key Points */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3">Key Points</h4>
                    <ul className="space-y-2">
                      {question.keyPoints.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <FiCheck className="text-green-600 mt-1 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tips */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3">Tips for Answering</h4>
                    <ul className="space-y-2">
                      {question.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <FiThumbsUp className="text-cyan-600 mt-1 flex-shrink-0" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Common Mistakes */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3">Common Mistakes</h4>
                    <ul className="space-y-2">
                      {question.commonMistakes.map((mistake, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-slate-700">
                          <FiX className="text-red-600 mt-1 flex-shrink-0" />
                          <span>{mistake}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Follow-up Questions */}
                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-900 mb-3">Follow-up Questions</h4>
                    <div className="space-y-2">
                      {question.followUpQuestions.map((followUp, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2 p-3 bg-cyan-50 rounded text-slate-700"
                        >
                          <FiHelpCircle className="text-cyan-600 mt-0.5 flex-shrink-0" />
                          <span>{followUp}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Resources */}
                  {question.resources && question.resources.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-slate-900 mb-3">Resources</h4>
                      <div className="space-y-2">
                        {question.resources.map((resource, idx) => (
                          <a
                            key={idx}
                            href="#"
                            className="block p-3 bg-indigo-50 rounded hover:bg-indigo-100 transition text-indigo-700"
                          >
                            📖 {resource.title} ({resource.type})
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredQuestions.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <FiSearch className="text-4xl text-slate-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">No questions found</h3>
            <p className="text-slate-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default InterviewQuestionLibrary;
