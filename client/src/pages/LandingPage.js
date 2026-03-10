import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar user={null} setUser={() => {}} />

      {/* Hero Section */}
      <section className="py-24 md:py-32 border-b border-slate-200 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-slate-900">
                Master Your Career,
                <br />
                <span className="text-cyan-500">Build Your Future</span>
              </h1>
              <p className="text-xl text-slate-600">
                All-in-one platform for job search, interview prep, and skill development. Land your dream role in tech.
              </p>
              <div className="flex gap-4 pt-4">
                <Link to="/register" className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold transition-colors duration-200">
                  Get Started Free
                </Link>
                <Link to="/learning" className="px-8 py-3 border-2 border-slate-300 text-slate-900 rounded-lg font-semibold hover:border-cyan-500 hover:text-cyan-500 transition-all duration-200">
                  Explore Features
                </Link>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="w-full max-w-md aspect-square rounded-xl border-2 border-cyan-200 bg-gradient-to-br from-cyan-50 to-white flex items-center justify-center shadow-lg">
                <svg viewBox="0 0 400 400" className="w-full h-full text-cyan-500">
                  <circle cx="200" cy="200" r="180" fill="rgba(6, 182, 212, 0.1)" />
                  <rect x="140" y="100" width="120" height="150" fill="currentColor" rx="8" />
                  <rect x="160" y="120" width="80" height="110" fill="rgba(6, 182, 212, 0.2)" rx="4" />
                  <circle cx="200" cy="250" r="20" fill="currentColor" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Everything You Need</h2>
            <p className="text-xl text-slate-600">Complete toolkit for career success</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 hover:border-cyan-400 hover:shadow-lg transition-all duration-300">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learning Preview */}
      <section className="py-24 border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Comprehensive Learning</h2>
            <p className="text-xl text-slate-600">Master skills with guided, structured learning paths</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { num: '1', title: 'Coding Practice', desc: 'Master algorithms with interactive problem sets' },
              { num: '2', title: 'Interview Questions', desc: 'Practice with real interview questions from top companies' },
              { num: '3', title: 'Mock Interviews', desc: 'Realistic interview simulations with AI-powered feedback' },
              { num: '4', title: 'Career Roadmaps', desc: 'Follow personalized learning paths designed by experts' },
            ].map((item, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-8 text-center hover:shadow-lg transition-all duration-300">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-cyan-400 to-cyan-500 text-white rounded-full mb-4 font-bold text-lg">
                  {item.num}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmaps Section */}
      <section className="py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Career Roadmaps</h2>
            <p className="text-xl text-slate-600">Structured learning paths from beginner to expert</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {roadmaps.map((roadmap, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:border-cyan-400 hover:shadow-lg transition-all duration-300">
                <div className="text-5xl mb-4">{roadmap.icon}</div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{roadmap.role}</h3>
                <p className="text-sm text-slate-600 mb-4">{roadmap.description}</p>
                <Link to="/career-roadmaps" className="text-cyan-600 font-semibold hover:text-cyan-700">
                  View Roadmap →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interview Section */}
      <section className="py-24 border-b border-slate-200 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Master Interview Skills</h2>
            <p className="text-xl text-slate-600">Think like a professional, prepare with confidence</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-4">
              {['DSA & Coding Interview Prep', 'Behavioral Interview Training', 'Mock Interviews', 'Real Interview Questions from Companies'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-8 h-8 bg-cyan-500 text-white rounded-full font-bold text-sm">✓</div>
                  <span className="text-lg text-slate-900">{item}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-center">
              <Link to="/interview-prep" className="px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold transition-colors duration-200">
                Start Practicing
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Success Stories</h2>
            <p className="text-xl text-slate-600">Students and professionals advancing their careers</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                <p className="italic text-slate-700 mb-4">"{testimonial.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-500 text-white rounded-full flex items-center justify-center font-bold text-sm">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{testimonial.name}</p>
                    <p className="text-sm text-slate-600">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-xl p-16 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Begin?</h2>
            <p className="text-xl text-slate-300 mb-8">Join thousands of professionals on their path to success</p>
            <Link to="/register" className="inline-block px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold transition-colors duration-200">
              Sign Up Free Now
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// Data
const features = [
  {
    icon: '💻',
    title: 'Code & Practice',
    description: 'Solve hundreds of coding problems and improve your problem-solving skills',
  },
  {
    icon: '🎯',
    title: 'Interview Prep',
    description: 'Practice with real interview questions and mock interviews',
  },
  {
    icon: '📚',
    title: 'Learning Paths',
    description: 'Follow structured roadmaps for any tech role you want to pursue',
  },
  {
    icon: '🏆',
    title: 'Track Progress',
    description: 'Monitor your learning progress with detailed analytics',
  },
  {
    icon: '🤝',
    title: 'Community',
    description: 'Connect with other learners and get support from mentors',
  },
  {
    icon: '⚡',
    title: 'Daily Challenges',
    description: 'Stay sharp with daily coding challenges and competitions',
  },
];

const roadmaps = [
  {
    icon: '⚛️',
    role: 'Frontend Developer',
    description: 'Learn React, Vue, and modern frontend frameworks',
  },
  {
    icon: '🔧',
    role: 'Backend Developer',
    description: 'Master Node.js, Python, databases, and system design',
  },
  {
    icon: '💿',
    role: 'Full Stack Developer',
    description: 'Become proficient in both frontend and backend development',
  },
  {
    icon: '🤖',
    role: 'Data Scientist',
    description: 'Learn Python, ML, and data analysis from scratch',
  },
];

const testimonials = [
  {
    quote: 'Guider helped me land my dream job at a FAANG company. The interview prep content was incredibly helpful.',
    name: 'Sarah Chen',
    role: 'Software Engineer at Google',
    initials: 'SC',
  },
  {
    quote: 'The learning paths are well-structured. I went from zero to getting hired in 6 months.',
    name: 'Raj Kumar',
    role: 'Full Stack Developer at Startup',
    initials: 'RK',
  },
  {
    quote: 'Best platform for interview preparation. The mock interviews felt so real!',
    name: 'Emily Rodriguez',
    role: 'Senior Engineer at Microsoft',
    initials: 'ER',
  },
];
