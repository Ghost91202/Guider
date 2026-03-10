import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export function CodingPracticeGuide() {
  return (
    <div className="min-h-screen bg-white bg-slate-950 text-black text-white">
      <Navbar user={null} setUser={() => {}} />

      <div className="py-24 md:py-32 border-b border-slate-200 border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Master Coding & Algorithms</h1>
          <p className="text-xl text-slate-600 text-slate-400">Solve real-world problems and build world-class coding skills</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <section className="py-16 border-b border-slate-200 border-slate-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Practice Coding?</h2>
          <p className="text-lg text-slate-600 text-slate-400 mb-12">
            Coding challenges are the foundation of technical interviews. Our platform provides hundreds of
            carefully curated problems to build your problem-solving skills.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🚀', title: 'Fast Learning', text: 'Learn algorithms through practice' },
              { icon: '📈', title: 'Progressive Difficulty', text: 'Start with easy, progress to hard' },
              { icon: '💡', title: 'Expert Solutions', text: 'Learn from multiple solution approaches' },
              { icon: '🏆', title: 'Gamified Learning', text: 'Earn points, badges, and compete' },
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-slate-600 text-slate-400">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 border-b border-slate-200 border-slate-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Problem Categories</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { emoji: '📚', name: 'Arrays & Strings', problems: 120 },
              { emoji: '🌳', name: 'Trees & Graphs', problems: 95 },
              { emoji: '⚡', name: 'Dynamic Programming', problems: 85 },
              { emoji: '🔀', name: 'Sorting & Searching', problems: 60 },
              { emoji: '➕', name: 'Math & Numbers', problems: 45 },
              { emoji: '🔗', name: 'Linked Lists', problems: 50 },
              { emoji: '📊', name: 'Hash Tables', problems: 35 },
              { emoji: '⏳', name: 'System Design', problems: 40 },
            ].map((cat, idx) => (
              <div key={idx} className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-4 text-center">
                <div className="text-3xl mb-2">{cat.emoji}</div>
                <h4 className="font-semibold text-sm mb-1">{cat.name}</h4>
                <p className="text-sm text-slate-600 text-slate-400">{cat.problems} problems</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 border-b border-slate-200 border-slate-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Key Features</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              { icon: '✨', title: 'Multiple Languages', desc: 'Code in Python, Java, C++, JavaScript, and more. Practice in the language you\'re most comfortable with.' },
              { icon: '⚙️', title: 'Real Compilers', desc: 'Execute your code instantly. See real-time feedback and performance metrics.' },
              { icon: '💬', title: 'Community Discussion', desc: 'Learn from others. Share solutions. Get help from our active community.' },
              { icon: '📊', title: 'Progress Tracking', desc: 'Track your progress. Identify weak areas. Focus your learning strategically.' },
              { icon: '🎯', title: 'Company-Specific Problems', desc: 'Practice problems from Google, Meta, Amazon, Microsoft, and more.' },
              { icon: '📚', title: 'Rich Editorials', desc: 'Learn from detailed editorials explaining optimal approaches and trade-offs.' },
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-3">{item.icon} {item.title}</h3>
                <p className="text-slate-600 text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 border-b border-slate-200 border-slate-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Learning Roadmap</h2>
          <p className="text-lg text-slate-600 text-slate-400 mb-8">Follow our structured learning path to master data structures and algorithms:</p>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: 1, title: 'Fundamentals', desc: 'Arrays, Strings, Basic Math' },
              { step: 2, title: 'Data Structures', desc: 'Lists, Stacks, Queues, Trees' },
              { step: 3, title: 'Algorithms', desc: 'Sorting, Searching, DP' },
              { step: 4, title: 'Advanced', desc: 'Graphs, System Design, Optimization' },
            ].map((item) => (
              <div key={item.step} className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white bg-slate-700 border-2 border-black border-white rounded-full mb-4 font-bold">
                  {item.step}
                </div>
                <h4 className="font-semibold mb-2">{item.title}</h4>
                <p className="text-sm text-slate-600 text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Start Solving Problems Today</h2>
          <p className="text-lg text-slate-600 text-slate-400 mb-8">Get unlimited access to hundreds of problems with detailed solutions</p>
          <Link to="/register" className="inline-block px-8 py-3 bg-black bg-white text-white text-black rounded-lg font-semibold hover:opacity-90 transition">
            Start Coding Now
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  );
}
