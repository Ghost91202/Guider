import React from 'react';
import { FiTarget, FiEye, FiHeart, FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

function About() {
  const values = [
    {
      icon: <FiTarget className="text-4xl" />,
      title: 'Mission-Driven',
      description: 'We help millions find meaningful work opportunities.',
    },
    {
      icon: <FiHeart className="text-4xl" />,
      title: 'User-Centric',
      description: 'Every decision is guided by what\'s best for our users.',
    },
    {
      icon: <FiEye className="text-4xl" />,
      title: 'Transparent',
      description: 'We believe in open communication and honesty.',
    },
  ];

  const team = [
    { name: 'Sarah Johnson', role: 'CEO & Founder', image: '👩‍💼' },
    { name: 'Michael Chen', role: 'CTO', image: '👨‍💻' },
    { name: 'Emma Davis', role: 'Head of Product', image: '👩‍🔬' },
    { name: 'James Wilson', role: 'Head of Sales', image: '👨‍💼' },
  ];

  const stats = [
    { number: '10M+', label: 'Active Users' },
    { number: '150K+', label: 'Active Jobs' },
    { number: '20K+', label: 'Companies' },
    { number: '2M+', label: 'Successful Matches' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */ }
      <Navbar />
      <div className="bg-gradient-to-r bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">About Guider</h1>
          <p className="text-xl text-cyan-100">
            Connecting talent with opportunity worldwide
          </p>
        </div>
      </div>

      {/* Story Section */}
      <section className="py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Story</h2>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Guider was founded in 2020 with a simple mission: to revolutionize the way people find jobs and companies hire talent. We believed that job search should be easy, transparent, and enjoyable.
              </p>
              <p className="text-slate-600 mb-4 leading-relaxed">
                What started as a small team of 5 has grown into a global platform serving millions of users across the world. Today, we're helping people find their dream jobs while helping companies build their best teams.
              </p>
              <p className="text-slate-600 leading-relaxed">
                We're committed to making a positive impact on the job market by providing transparency, accessibility, and equal opportunities for everyone.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg h-64 flex items-center justify-center">
              <span className="text-8xl">🚀</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, idx) => (
              <div key={idx} className="bg-white rounded-lg p-6 border border-slate-200">
                <div className="text-cyan-600 mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{value.title}</h3>
                <p className="text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => (
              <div key={idx}>
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <p className="text-cyan-100 text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="text-center bg-slate-50 rounded-lg p-6 border border-slate-200 hover:shadow-lg transition"
              >
                <div className="text-6xl mb-4">{member.image}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{member.name}</h3>
                <p className="text-slate-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r bg-black text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Find Your Next Opportunity?</h2>
          <p className="text-xl text-cyan-100 mb-8">
            Join millions of users who have found success with Guider.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <Link
              to="/register"
              className="bg-white text-cyan-600 px-8 py-3 rounded-lg hover:bg-slate-100 font-semibold transition inline-flex items-center justify-center gap-2"
            >
              Get Started
              <FiArrowRight />
            </Link>
            <Link
              to="/jobs"
              className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-white hover:bg-opacity-10 font-semibold transition"
            >
              Browse Jobs
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
