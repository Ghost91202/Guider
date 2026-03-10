import React from 'react';
import { Link } from 'react-router-dom';
import { FiCalendar, FiArrowRight, FiClock, FiUser } from 'react-icons/fi';
import Navbar from '../components/Navbar';

function CareerTips() {
  const articles = [
    {
      id: 1,
      title: 'How to Find the Right Job That Matches Your Goals',
      author: 'Sarah Johnson',
      date: 'March 1, 2026',
      readTime: '8 min read',
      category: 'Job Search',
      description:
        'Learn how to identify and pursue jobs that align with your skills, values, and long-term career objectives. This guide covers job research, networking, and positioning yourself for success.',
      image: '🎯',
    },
    {
      id: 2,
      title: 'Networking Tips for Career Professionals',
      author: 'Michael Chen',
      date: 'February 25, 2026',
      readTime: '6 min read',
      category: 'Networking',
      description:
        'Master the art of professional networking. Discover strategies to build meaningful connections, leverage LinkedIn, and create opportunities for career advancement.',
      image: '🤝',
    },
    {
      id: 3,
      title: 'Career Growth Strategies in 2026',
      author: 'Emma Davis',
      date: 'February 20, 2026',
      readTime: '10 min read',
      category: 'Career Growth',
      description:
        'Explore proven strategies to accelerate your career growth. Learn about skill development, continuous learning, and creating a personal development plan.',
      image: '📈',
    },
    {
      id: 4,
      title: 'In-Demand Skills to Learn This Year',
      author: 'David Kumar',
      date: 'February 15, 2026',
      readTime: '7 min read',
      category: 'Skills',
      description:
        'Stay competitive in the job market by learning the most in-demand skills. We break down what employers are looking for and how to develop these skills.',
      image: '💡',
    },
    {
      id: 5,
      title: 'Building Your Professional Brand Online',
      author: 'Lisa Wong',
      date: 'February 10, 2026',
      readTime: '9 min read',
      category: 'Personal Branding',
      description:
        'Create a strong online presence that attracts recruiters and opportunities. Learn about LinkedIn optimization, portfolio building, and thought leadership.',
      image: '🌟',
    },
    {
      id: 6,
      title: 'Remote Work: Tips for Success',
      author: 'James Wilson',
      date: 'February 5, 2026',
      readTime: '6 min read',
      category: 'Remote Work',
      description:
        'Thrive in a remote work environment. Discover productivity tips, communication strategies, and how to maintain work-life balance.',
      image: '💻',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      {/* Header */}
      <div className="bg-gradient-to-r bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Career Tips & Advice</h1>
          <p className="text-xl text-cyan-100">
            Expert insights to help you succeed in your career journey
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {articles.map((article) => (
            <div
              key={article.id}
              className="bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg hover:border-cyan-200 transition group"
            >
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 h-40 flex items-center justify-center text-7xl group-hover:scale-105 transition">
                {article.image}
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs bg-cyan-100 text-cyan-700 px-3 py-1 rounded-full font-semibold">
                    {article.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-cyan-600 transition">
                  {article.title}
                </h3>
                <p className="text-slate-600 text-sm mb-4">{article.description}</p>

                <div className="flex flex-wrap gap-4 text-xs text-slate-500 mb-4">
                  <div className="flex items-center gap-1">
                    <FiUser className="text-lg" />
                    {article.author}
                  </div>
                  <div className="flex items-center gap-1">
                    <FiCalendar className="text-lg" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <FiClock className="text-lg" />
                    {article.readTime}
                  </div>
                </div>

                <button className="inline-flex items-center text-cyan-600 hover:text-cyan-700 font-semibold group-hover:gap-3 transition">
                  Read Article
                  <FiArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-cyan-600 text-white py-12 mt-8">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Get Career Tips Weekly</h2>
          <p className="text-lg text-cyan-100 mb-6">
            Subscribe to our newsletter for expert career advice and job market insights delivered to your inbox.
          </p>
          <form className="flex flex-col md:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg text-slate-900 focus:outline-none"
              required
            />
            <button
              type="submit"
              className="bg-white text-cyan-600 px-6 py-3 rounded-lg hover:bg-slate-100 font-semibold transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CareerTips;
