import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
  FiSearch,
  FiCheckCircle,
  FiUsers,
  FiBriefcase,
  FiArrowRight,
  FiMapPin,
  FiDollarSign,
  FiClock,
  FiHeart,
  FiLayers,
  FiTrendingUp,
  FiMail,
  FiDownload,
  FiBarChart2,
  FiFileText,
  FiPhone,
  FiGithub,
  FiLinkedin,
  FiTwitter,
} from 'react-icons/fi';

export default function Landing({ user, setUser }) {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState('all');
  const [emailAlert, setEmailAlert] = useState('');
  const [alertJobType, setAlertJobType] = useState('');

  const submitSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (location) params.set('location', location);
    if (jobType !== 'all') params.set('jobType', jobType);
    navigate(`/jobs?${params.toString()}`);
  };

  const handleJobAlert = (e) => {
    e.preventDefault();
    if (emailAlert && alertJobType) {
      alert(`Job alert set for: ${alertJobType} jobs at ${emailAlert}`);
      setEmailAlert('');
      setAlertJobType('');
    }
  };

  // Mock data for featured jobs
  const featuredJobs = [
    {
      id: 1,
      title: 'Senior React Developer',
      company: 'TechCorp',
      location: 'San Francisco, CA',
      salary: '$150k - $190k',
      type: 'Remote',
      tags: ['React', 'TypeScript', 'Node.js'],
    },
    {
      id: 2,
      title: 'Data Scientist',
      company: 'DataFlow',
      location: 'New York, NY',
      salary: '$140k - $180k',
      type: 'Hybrid',
      tags: ['Python', 'ML', 'SQL'],
    },
    {
      id: 3,
      title: 'Product Manager',
      company: 'StartupAI',
      location: 'Remote',
      salary: '$130k - $170k',
      type: 'Remote',
      tags: ['Product Strategy', 'Analytics'],
    },
    {
      id: 4,
      title: 'Full Stack Engineer',
      company: 'CloudSys',
      location: 'Austin, TX',
      salary: '$120k - $160k',
      type: 'Onsite',
      tags: ['JavaScript', 'AWS', 'DevOps'],
    },
  ];

  const jobCategories = [
    { name: 'Software Development', count: 8500, icon: '💻' },
    { name: 'Data Science', count: 2100, icon: '📊' },
    { name: 'Product Management', count: 1800, icon: '🎯' },
    { name: 'Design', count: 1500, icon: '🎨' },
    { name: 'Marketing', count: 2200, icon: '📢' },
    { name: 'Finance', count: 1200, icon: '💰' },
    { name: 'Sales', count: 2800, icon: '📈' },
    { name: 'Customer Support', count: 1900, icon: '🎧' },
  ];

  const companies = [
    { name: 'TechCorp', jobs: 45, logo: '🏢', industry: 'SaaS' },
    { name: 'DataFlow', jobs: 32, logo: '🔍', industry: 'Analytics' },
    { name: 'StartupAI', jobs: 28, logo: '🤖', industry: 'AI/ML' },
    { name: 'CloudSys', jobs: 38, logo: '☁️', industry: 'Cloud' },
    { name: 'FinTech Pro', jobs: 25, logo: '💳', industry: 'FinTech' },
    { name: 'MediaX', jobs: 19, logo: '📺', industry: 'Media' },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Senior Engineer at TechCorp',
      quote: 'Found my dream job within 2 weeks. The matching algorithm really works!',
      avatar: '👩‍💻',
    },
    {
      name: 'Marcus Johnson',
      role: 'Recruiter at DataFlow',
      quote: 'We hired 5 great engineers using Guider. Highly recommend it!',
      avatar: '👨‍💼',
    },
    {
      name: 'Emma Rodriguez',
      role: 'Product Manager at StartupAI',
      quote: 'Love how easy it is to post jobs and manage candidates.',
      avatar: '👩‍🔬',
    },
  ];

  const features = [
    {
      title: 'Smart Job Matching',
      description: 'AI-powered recommendations based on your skills and experience',
      icon: <FiTrendingUp className="text-3xl" />,
    },
    {
      title: 'One-Click Apply',
      description: 'Apply to jobs instantly with your saved profile',
      icon: <FiCheckCircle className="text-3xl" />,
    },
    {
      title: 'Advanced Search',
      description: 'Filter by salary, location, company, and more',
      icon: <FiSearch className="text-3xl" />,
    },
    {
      title: 'Recruiter Tools',
      description: 'Post jobs and find top talent quickly',
      icon: <FiUsers className="text-3xl" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* NAVBAR */}
      <Navbar user={user} setUser={setUser} />

      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-blue-50 to-white pt-16 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
            <div>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Find Your Next <span className="text-cyan-600">Opportunity</span>
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Discover thousands of jobs from leading companies and exciting startups. Join millions of job seekers finding their perfect fit.
              </p>

              {/* Search Bar with Filters */}
              <form onSubmit={submitSearch} className="space-y-4 mb-8">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="flex-1 relative">
                    <FiSearch className="absolute left-4 top-4 text-slate-400 text-xl" />
                    <input
                      type="text"
                      placeholder="Job title, keywords, or company"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent"
                    />
                  </div>
                  <div className="flex-1 relative">
                    <FiMapPin className="absolute left-4 top-4 text-slate-400 text-xl" />
                    <input
                      type="text"
                      placeholder="City or country"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full pl-12 pr-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent"
                    />
                  </div>
                  <select
                    value={jobType}
                    onChange={(e) => setJobType(e.target.value)}
                    className="px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent"
                  >
                    <option value="all">All Types</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Onsite">Onsite</option>
                  </select>
                </div>
                <div className="flex flex-col md:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 md:flex-none bg-cyan-600 text-white px-8 py-3 rounded-lg hover:bg-cyan-700 font-semibold transition flex items-center justify-center gap-2"
                  >
                    <FiSearch className="text-lg" />
                    Search Jobs
                  </button>
                  <Link
                    to="/register"
                    className="flex-1 md:flex-none border-2 border-cyan-600 text-cyan-600 px-8 py-3 rounded-lg hover:bg-cyan-50 font-semibold transition flex items-center justify-center gap-2"
                  >
                    <FiBriefcase className="text-lg" />
                    Post a Job
                  </Link>
                </div>
              </form>

              <p className="text-sm text-slate-500">
                Popular searches: <span className="font-medium text-slate-700">React Developer</span>, <span className="font-medium text-slate-700">Data Scientist</span>, <span className="font-medium text-slate-700">Remote Jobs</span>
              </p>
            </div>

            {/* Hero Illustration */}
            <div className="hidden md:flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-3xl blur-2xl opacity-20"></div>
                <div className="relative bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-8 shadow-xl">
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="text-sm font-semibold text-slate-900">Senior Frontend Engineer</div>
                      <div className="text-xs text-slate-500 mt-1">TechCorp • Remote</div>
                      <div className="flex gap-2 mt-3">
                        <span className="text-xs bg-cyan-100 text-cyan-700 px-2 py-1 rounded">React</span>
                        <span className="text-xs bg-cyan-100 text-cyan-700 px-2 py-1 rounded">TypeScript</span>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <div className="text-sm font-semibold text-slate-900">Product Manager</div>
                      <div className="text-xs text-slate-500 mt-1">StartupAI • San Francisco</div>
                      <div className="flex gap-2 mt-3">
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">Remote</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST INDICATORS */}
      <section className="bg-slate-50 py-12 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-cyan-600 mb-2">150K+</div>
              <p className="text-slate-600 font-medium">Active Jobs</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-green-600 mb-2">20K+</div>
              <p className="text-slate-600 font-medium">Companies Hiring</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">10M+</div>
              <p className="text-slate-600 font-medium">Active Candidates</p>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-orange-600 mb-2">2M+</div>
              <p className="text-slate-600 font-medium">Successful Matches</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED JOBS SECTION */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-2">Featured Jobs</h2>
              <p className="text-slate-600">Trending opportunities from top companies</p>
            </div>
            <Link
              to="/jobs"
              className="text-cyan-600 hover:text-cyan-700 font-semibold flex items-center gap-2"
            >
              View All Jobs
              <FiArrowRight />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {featuredJobs.map((job) => (
              <div
                key={job.id}
                className="border border-slate-200 rounded-lg p-6 hover:shadow-lg hover:border-cyan-200 transition group cursor-pointer"
              >
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-cyan-600 transition">
                      {job.title}
                    </h3>
                    <p className="text-slate-600 font-medium mt-1">{job.company?.name || 'Company not specified'}</p>
                  </div>
                  <button className="text-slate-400 hover:text-red-500 transition">
                    <FiHeart className="text-2xl" />
                  </button>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-slate-600">
                    <FiMapPin className="text-lg" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <FiDollarSign className="text-lg" />
                    {job.salary}
                  </div>
                  <div className="flex items-center gap-2 text-slate-600">
                    <FiClock className="text-lg" />
                    {job.type}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-sm bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button className="w-full border-2 border-cyan-600 text-cyan-600 py-2 rounded-lg hover:bg-cyan-50 font-semibold transition">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. JOB CATEGORIES */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-2">Explore by Category</h2>
            <p className="text-slate-600 text-lg">Find jobs in your field of interest</p>
          </div>

          <div className="grid md:grid-cols-4 gap-4">
            {jobCategories.map((category, idx) => (
              <Link
                key={idx}
                to={`/jobs?search=${encodeURIComponent(category.name)}`}
                className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg hover:border-cyan-200 transition group cursor-pointer"
              >
                <div className="text-4xl mb-3">{category.icon}</div>
                <h3 className="font-bold text-slate-900 group-hover:text-cyan-600 transition">
                  {category.name}
                </h3>
                <p className="text-sm text-slate-600 mt-2">{category.count.toLocaleString()} open jobs</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPANIES SECTION */}
      <section className="py-20 bg-white" id="companies">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-2">Companies Hiring</h2>
            <p className="text-slate-600 text-lg">Work with innovative companies worldwide</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {companies.map((company, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-br from-gray-50 to-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition"
              >
                <div className="text-5xl mb-4">{company.logo}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">{company.name}</h3>
                <p className="text-sm text-slate-600 mb-4">{company.industry}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-semibold text-cyan-600">
                    {company.jobs} open positions
                  </span>
                  <Link
                    to={`/jobs?search=${encodeURIComponent(company.name)}`}
                    className="text-cyan-600 hover:text-cyan-700"
                  >
                    <FiArrowRight />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/jobs"
              className="inline-block border-2 border-cyan-600 text-cyan-600 px-8 py-3 rounded-lg hover:bg-cyan-50 font-semibold transition"
            >
              View All Companies
            </Link>
          </div>
        </div>
      </section>

      {/* 6. REMOTE JOBS SECTION */}
      <section className="py-20 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-2">Remote & Flexible Jobs</h2>
            <p className="text-slate-600 text-lg">Work from anywhere, on your terms</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {['Remote Engineering', 'Remote Product', 'Remote Marketing'].map((job, idx) => (
              <Link
                key={idx}
                to={`/jobs?search=${encodeURIComponent(job)}&jobType=Remote`}
                className="bg-white rounded-lg p-8 text-center hover:shadow-lg transition border border-slate-200"
              >
                <div className="text-5xl mb-4">🌍</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{job}</h3>
                <p className="text-slate-600 mb-4">Explore remote opportunities</p>
                <div className="text-cyan-600 font-semibold flex items-center justify-center gap-2">
                  Browse <FiArrowRight />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOW IT WORKS SECTION */}
      <section className="py-20 bg-white" id="how-it-works">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-slate-900 text-center mb-16">How It Works</h2>

          <div className="grid md:grid-cols-2 gap-16">
            {/* For Candidates */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-8">For Job Seekers</h3>
              <div className="space-y-8">
                {[
                  { step: 1, title: 'Create Profile', desc: 'Set up your profile with your skills, experience, and preferences' },
                  { step: 2, title: 'Discover Jobs', desc: 'Browse thousands of jobs matched to your profile' },
                  { step: 3, title: 'Apply Instantly', desc: 'Apply to jobs with one click and track your applications' },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-full bg-cyan-600 text-white font-bold text-lg">
                        {item.step}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/register"
                className="mt-8 inline-block bg-cyan-600 text-white px-8 py-3 rounded-lg hover:bg-cyan-700 font-semibold transition"
              >
                Create Profile
              </Link>
            </div>

            {/* For Recruiters */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-8">For Recruiters</h3>
              <div className="space-y-8">
                {[
                  { step: 1, title: 'Post Job', desc: 'Create and publish job listings in minutes' },
                  { step: 2, title: 'Search Candidates', desc: 'Find qualified candidates using advanced filters' },
                  { step: 3, title: 'Hire Faster', desc: 'Manage applications and communicate with candidates' },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center h-12 w-12 rounded-full bg-purple-600 text-white font-bold text-lg">
                        {item.step}
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                      <p className="text-slate-600 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/register"
                className="mt-8 inline-block bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 font-semibold transition"
              >
                Post a Job
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. JOB MATCHING / AI RECOMMENDATION */}
      <section className="py-20 bg-gradient-to-r bg-black text-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">AI-Powered Job Matching</h2>
              <p className="text-xl mb-6 text-cyan-100">
                We match your skills with the best jobs automatically. Our intelligent algorithm learns from your preferences and career goals.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  'Personalized job recommendations',
                  'Match score based on your profile',
                  'Salary transparency',
                  'Company culture insights',
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <FiCheckCircle className="text-2xl text-green-300" />
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/register"
                className="bg-white text-cyan-600 px-8 py-3 rounded-lg hover:bg-slate-100 font-semibold transition inline-block"
              >
                Get Started Today
              </Link>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-8 backdrop-blur">
              <div className="space-y-4">
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="text-sm font-semibold mb-1">Your Profile Match</div>
                  <div className="flex items-center gap-2">
                    <div className="text-3xl font-bold">92%</div>
                    <div className="flex-1 bg-white bg-opacity-30 rounded-full h-2">
                      <div className="bg-green-400 h-2 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>
                </div>
                <div className="bg-white bg-opacity-20 rounded-lg p-4">
                  <div className="text-sm font-semibold mb-2">Top 3 Skills Match</div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>React.js</span>
                      <span>95%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>TypeScript</span>
                      <span>88%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Node.js</span>
                      <span>85%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-2">Success Stories</h2>
            <p className="text-slate-600 text-lg">Hear from people finding their perfect opportunities</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-lg p-8 shadow-sm border border-slate-200">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">{testimonial.avatar}</div>
                  <div>
                    <p className="font-bold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-slate-700 italic">"{testimonial.quote}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">⭐</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FEATURE HIGHLIGHTS */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-2">Why Choose Guider?</h2>
            <p className="text-slate-600 text-lg">Everything you need to find the perfect job</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="flex gap-6 p-6 border border-slate-200 rounded-lg hover:shadow-lg hover:border-cyan-200 transition"
              >
                <div className="flex-shrink-0 text-cyan-600">{feature.icon}</div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. JOB ALERT SIGNUP */}
      <section className="py-20 bg-gradient-to-r bg-slate-900 border-b-2 border-black text-white">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <FiMail className="text-6xl mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">Never Miss a Job</h2>
          <p className="text-xl text-purple-100 mb-8">
            Subscribe to job alerts and get opportunities delivered straight to your inbox
          </p>

          <form onSubmit={handleJobAlert} className="space-y-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={emailAlert}
              onChange={(e) => setEmailAlert(e.target.value)}
              className="w-full px-6 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            />
            <select
              value={alertJobType}
              onChange={(e) => setAlertJobType(e.target.value)}
              className="w-full px-6 py-3 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-cyan-400"
              required
            >
              <option value="">Select job type</option>
              <option value="Engineering">Engineering</option>
              <option value="Design">Design</option>
              <option value="Product">Product Management</option>
              <option value="Data Science">Data Science</option>
              <option value="Marketing">Marketing</option>
              <option value="Sales">Sales</option>
            </select>
            <button
              type="submit"
              className="w-full bg-white text-purple-600 py-3 rounded-lg font-semibold hover:bg-slate-100 transition"
            >
              Create Job Alert
            </button>
          </form>
        </div>
      </section>

      {/* 12. CALL TO ACTION SECTION */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-6">Ready to Find Your Dream Job?</h2>
          <p className="text-2xl text-slate-300 mb-12">
            Join millions of job seekers and land your next opportunity today.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <Link
              to="/register"
              className="bg-cyan-600 text-white px-8 py-4 rounded-lg hover:bg-cyan-700 font-semibold text-lg transition"
            >
              Create Profile
            </Link>
            <Link
              to="/jobs"
              className="bg-slate-700 text-white px-8 py-4 rounded-lg hover:bg-slate-600 font-semibold text-lg transition"
            >
              Browse Jobs
            </Link>
            <Link
              to="/register"
              className="bg-purple-600 text-white px-8 py-4 rounded-lg hover:bg-purple-700 font-semibold text-lg transition"
            >
              Post a Job
            </Link>
          </div>
        </div>
      </section>

      {/* 13. FOOTER SECTION */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <div className="text-2xl font-bold text-white mb-4">Guider</div>
              <p className="text-sm mb-4">The modern job portal connecting talent with opportunity.</p>
              <div className="flex gap-4">
                <a href="#" className="text-slate-400 hover:text-white transition">
                  <FiLinkedin className="text-xl" />
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition">
                  <FiTwitter className="text-xl" />
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition">
                  <FiGithub className="text-xl" />
                </a>
              </div>
            </div>

            {/* Product */}
            <div>
              <h3 className="font-bold text-white mb-4">Product</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/jobs" className="hover:text-white transition">
                    Browse Jobs
                  </Link>
                </li>
                <li>
                  <a href="#companies" className="hover:text-white transition">
                    Companies
                  </a>
                </li>
                <li>
                  <Link to="/candidate-dashboard" className="hover:text-white transition">
                    Candidate Dashboard
                  </Link>
                </li>
                <li>
                  <Link to="/recruiter" className="hover:text-white transition">
                    Recruiter Dashboard
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-bold text-white mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Career Tips
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Resume Guide
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Interview Prep
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Salary Guide
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-bold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms of Service
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8">
            <div className="grid md:grid-cols-2 gap-4 text-sm text-center md:text-left">
              <p>&copy; 2026 Guider. All rights reserved.</p>
              <p>Making hiring and job search smarter for everyone.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
