import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export function CareerRoadmapsGuide() {
  return (
    <div className="min-h-screen bg-white bg-slate-950 text-black text-white">
      <Navbar user={null} setUser={() => {}} />

      <div className="py-24 md:py-32 border-b border-slate-200 border-slate-800">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">Career Roadmaps for Every Tech Role</h1>
          <p className="text-xl text-slate-600 text-slate-400">Structured learning paths from beginner to expert status</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <section className="py-16 border-b border-slate-200 border-slate-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">What Are Career Roadmaps?</h2>
          <p className="text-lg text-slate-600 text-slate-400 mb-12">
            Career Roadmaps are structured learning paths designed by industry experts to guide you
            towards becoming proficient in specific tech roles. Each roadmap includes skills to master,
            projects to build, and milestones to achieve.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🎯', title: '6-12 Months', text: 'Complete roadmaps in 6-12 months' },
              { icon: '✅', title: '100% Achievable', text: 'Designed for average learners' },
              { icon: '📋', title: 'Structured Path', text: 'Clear milestones and outcomes' },
              { icon: '💼', title: 'Job-Ready', text: 'Projects that look great on resumes' },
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
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Available Career Tracks</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: '⚛️',
                title: 'Frontend Developer',
                time: '6-8 months',
                skills: ['HTML/CSS', 'JavaScript', 'React', 'Redux', 'TypeScript'],
                projects: 5
              },
              {
                icon: '🔧',
                title: 'Backend Developer',
                time: '8-10 months',
                skills: ['Node.js', 'Express', 'Databases', 'APIs', 'Cloud'],
                projects: 5
              },
              {
                icon: '💿',
                title: 'Full Stack Developer',
                time: '10-12 months',
                skills: ['Frontend', 'Backend', 'Databases', 'DevOps', 'Deployment'],
                projects: 8
              },
              {
                icon: '🤖',
                title: 'Data Scientist',
                time: '9-12 months',
                skills: ['Python', 'ML', 'Statistics', 'Data Analysis', 'Deep Learning'],
                projects: 4
              },
              {
                icon: '📱',
                title: 'Mobile Developer',
                time: '7-9 months',
                skills: ['React Native', 'Flutter', 'APIs', 'Mobile Design', 'UX'],
                projects: 4
              },
              {
                icon: '🏗️',
                title: 'DevOps Engineer',
                time: '8-11 months',
                skills: ['Linux', 'Docker', 'Kubernetes', 'CI/CD', 'Cloud'],
                projects: 5
              },
            ].map((roadmap, idx) => (
              <div key={idx} className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
                <div className="text-4xl mb-3">{roadmap.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{roadmap.title}</h3>
                <p className="text-sm text-slate-600 text-slate-400 mb-3">⏱️ {roadmap.time}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {roadmap.skills.map((skill) => (
                    <span key={skill} className="inline-block bg-white bg-slate-700 text-xs px-2 py-1 rounded border border-slate-200 border-slate-600">{skill}</span>
                  ))}
                </div>
                <p className="text-sm text-slate-600 text-slate-400 mb-4">📦 {roadmap.projects} capstone projects</p>
                <Link to="/register" className="text-cyan-600 text-cyan-400 font-semibold hover:underline">
                  View Roadmap →
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 border-b border-slate-200 border-slate-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">What's Included in Each Roadmap</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">📚 Curated Learning Resources</h3>
              <p className="text-slate-600 text-slate-400 mb-4">Handpicked articles, tutorials, and documentation links from the best sources.</p>
              <ul className="space-y-2 text-sm text-slate-600 text-slate-400">
                <li className="flex items-center gap-2"><span>→</span> Starting from zero</li>
                <li className="flex items-center gap-2"><span>→</span> Intermediate concepts</li>
                <li className="flex items-center gap-2"><span>→</span> Advanced topics</li>
                <li className="flex items-center gap-2"><span>→</span> Best practices</li>
              </ul>
            </div>

            <div className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">🎓 Interactive Courses</h3>
              <p className="text-slate-600 text-slate-400 mb-4">Video tutorials and interactive modules to accelerate your learning.</p>
              <ul className="space-y-2 text-sm text-slate-600 text-slate-400">
                <li className="flex items-center gap-2"><span>→</span> Auto-paced learning</li>
                <li className="flex items-center gap-2"><span>→</span> Hands-on practice</li>
                <li className="flex items-center gap-2"><span>→</span> Real-world examples</li>
                <li className="flex items-center gap-2"><span>→</span> Expert instruction</li>
              </ul>
            </div>

            <div className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">📦 Capstone Projects</h3>
              <p className="text-slate-600 text-slate-400 mb-4">Build real projects that you can add to your portfolio and GitHub.</p>
              <ul className="space-y-2 text-sm text-slate-600 text-slate-400">
                <li className="flex items-center gap-2"><span>→</span> Portfolio-worthy projects</li>
                <li className="flex items-center gap-2"><span>→</span> Step-by-step guides</li>
                <li className="flex items-center gap-2"><span>→</span> Code review feedback</li>
                <li className="flex items-center gap-2"><span>→</span> Deployment guidance</li>
              </ul>
            </div>

            <div className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">📊 Progress Tracking</h3>
              <p className="text-slate-600 text-slate-400 mb-4">Monitor your progress with detailed analytics and performance insights.</p>
              <ul className="space-y-2 text-sm text-slate-600 text-slate-400">
                <li className="flex items-center gap-2"><span>→</span> Milestone tracking</li>
                <li className="flex items-center gap-2"><span>→</span> Completion percentage</li>
                <li className="flex items-center gap-2"><span>→</span> Time invested</li>
                <li className="flex items-center gap-2"><span>→</span> Skill assessments</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 border-b border-slate-200 border-slate-800">
          <h2 className="text-3xl md:text-4xl font-bold mb-8">Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { story: 'Got hired at Google after completing the Frontend Dev roadmap', name: 'Sarah', role: 'Frontend Engineer' },
              { story: 'Transitioned to tech from finance using the Full Stack roadmap', name: 'Raj', role: 'Full Stack Developer' },
              { story: 'Landed a startup role as Data Scientist in 9 months', name: 'Priya', role: 'Data Scientist' },
            ].map((s, idx) => (
              <div key={idx} className="bg-slate-50 bg-slate-800 border border-slate-200 border-slate-700 rounded-lg p-6">
                <p className="italic text-slate-700 text-slate-300 mb-4">"{s.story}"</p>
                <p className="font-semibold">{s.name}</p>
                <p className="text-sm text-slate-600 text-slate-400">{s.role}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Pick Your Career Path</h2>
          <p className="text-lg text-slate-600 text-slate-400 mb-8">Start your structured learning journey today</p>
          <Link to="/register" className="inline-block px-8 py-3 bg-black bg-white text-white text-black rounded-lg font-semibold hover:opacity-90 transition">
            Get Started Now
          </Link>
        </section>
      </div>

      <Footer />
    </div>
  );
}
