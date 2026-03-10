import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export function InterviewPrepGuide() {
  return (
    <div className="min-h-screen bg-white bg-slate-950 text-black text-white">
      <Navbar user={null} setUser={() => {}} />

      <div className="py-24 md:py-32 border-b border-slate-200 border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Master Your Interview Skills</h1>
          <p className="text-xl text-slate-600 text-slate-400">Comprehensive guide to acing technical and behavioral interviews</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <section className="py-16 border-b border-slate-200 border-slate-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Interview Preparation Matters</h2>
          <p className="text-lg text-slate-600 text-slate-400 mb-12">
            Interviews are your chance to showcase your skills and land your dream job. With proper preparation,
            you can significantly increase your chances of success.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📊', title: 'Data-Driven Results', text: '85% of our users pass their interviews on first attempt' },
              { icon: '🎯', title: 'Targeted Practice', text: 'Practice with real questions from top companies' },
              { icon: '⏱️', title: 'Time Management', text: 'Learn optimal strategies to solve problems quickly' },
              { icon: '🤝', title: 'Behavioral Mastery', text: 'Master the art of answering behavioral questions' },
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
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Interview Preparation Components</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">💻 Coding Interview Prep</h3>
              <p className="text-slate-600 text-slate-400 mb-4">Master data structures, algorithms, and problem-solving techniques used in technical interviews at top companies.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><span>→</span> Arrays, Strings, and Linked Lists</li>
                <li className="flex items-center gap-2"><span>→</span> Trees, Graphs, and Dynamic Programming</li>
                <li className="flex items-center gap-2"><span>→</span> System Design and Scalability</li>
                <li className="flex items-center gap-2"><span>→</span> Real coding challenges from Google, Meta, Amazon</li>
              </ul>
            </div>

            <div className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">🎤 Behavioral Interview Training</h3>
              <p className="text-slate-600 text-slate-400 mb-4">Learn how to answer behavioral questions effectively and tell compelling stories about your experiences.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><span>→</span> STAR Method (Situation, Task, Action, Result)</li>
                <li className="flex items-center gap-2"><span>→</span> Common behavioral questions and answers</li>
                <li className="flex items-center gap-2"><span>→</span> How to highlight your strengths</li>
                <li className="flex items-center gap-2"><span>→</span> Handling difficult questions gracefully</li>
              </ul>
            </div>

            <div className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">🎬 Mock Interviews</h3>
              <p className="text-slate-600 text-slate-400 mb-4">Practice interview simulations with AI-powered feedback to improve your performance.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><span>→</span> Real-time interview simulation</li>
                <li className="flex items-center gap-2"><span>→</span> AI-powered feedback and suggestions</li>
                <li className="flex items-center gap-2"><span>→</span> Performance tracking and analytics</li>
                <li className="flex items-center gap-2"><span>→</span> Company-specific interview patterns</li>
              </ul>
            </div>

            <div className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">📚 Question Library</h3>
              <p className="text-slate-600 text-slate-400 mb-4">Access thousands of real interview questions from top companies with detailed explanations.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><span>→</span> 500+ interview questions</li>
                <li className="flex items-center gap-2"><span>→</span> Solutions and explanations</li>
                <li className="flex items-center gap-2"><span>→</span> Difficulty levels and topics</li>
                <li className="flex items-center gap-2"><span>→</span> Company-specific question sets</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 border-b border-slate-200 border-slate-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Preparation Timeline</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { period: 'Week 1-2', title: 'Foundation Building', desc: 'Review data structures and basics. Take initial assessment tests.' },
              { period: 'Week 3-6', title: 'Intensive Practice', desc: 'Solve 100+ problems. Practice mock interviews 2-3 times per week.' },
              { period: 'Week 7-8', title: 'Final Push', desc: 'Review weak areas. Do company-specific preparation.' },
              { period: 'Interview Week', title: 'Ready to Go', desc: 'Execute with confidence. Apply everything you\'ve learned.' },
            ].map((item, idx) => (
              <div key={idx} className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-white bg-slate-700 border-2 border-black border-white rounded-full mb-4 font-bold text-sm">
                  {idx + 1}
                </div>
                <div className="text-sm font-semibold text-slate-600 text-slate-400 mb-2">{item.period}</div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Start?</h2>
          <p className="text-lg text-slate-600 text-slate-400 mb-8">Join thousands of professionals preparing for their dream jobs</p>
          <Link to="/register" className="inline-block px-8 py-3 bg-black bg-white text-white text-black rounded-lg font-semibold hover:opacity-90 transition">
            Get Started Free
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  );
}
