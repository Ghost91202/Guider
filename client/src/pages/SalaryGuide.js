import React, { useState } from 'react';
import { FiTrendingUp, FiMapPin, FiBarChart2 } from 'react-icons/fi';
import Navbar from '../components/Navbar';

function SalaryGuide() {
  const [selectedRole, setSelectedRole] = useState('Software Engineer');

  const salaryData = [
    { role: 'Software Engineer', salary: '₹10,00,000 - ₹20,00,000', experience: '0-2 years' },
    { role: 'Senior Software Engineer', salary: '₹15,00,000 - ₹30,00,000', experience: '5+ years' },
    { role: 'Product Manager', salary: '₹12,00,000 - ₹25,00,000', experience: '3+ years' },
    { role: 'Data Scientist', salary: '₹10,00,000 - ₹22,00,000', experience: '2+ years' },
    { role: 'DevOps Engineer', salary: '₹12,00,000 - ₹26,00,000', experience: '3+ years' },
    { role: 'UX/UI Designer', salary: '₹8,00,000 - ₹18,00,000', experience: '2+ years' },
    { role: 'Business Analyst', salary: '₹7,00,000 - ₹16,00,000', experience: '2+ years' },
    { role: 'Marketing Manager', salary: '₹8,00,000 - ₹20,00,000', experience: '3+ years' },
  ];

  const locationSalaries = [
    { location: 'San Francisco', multiplier: '1.4x', baseRole: 'Software Engineer' },
    { location: 'New York', multiplier: '1.3x', baseRole: 'Software Engineer' },
    { location: 'Chicago', multiplier: '0.95x', baseRole: 'Software Engineer' },
    { location: 'Austin', multiplier: '1.1x', baseRole: 'Software Engineer' },
    { location: 'Seattle', multiplier: '1.25x', baseRole: 'Software Engineer' },
    { location: 'Remote', multiplier: '1.0x', baseRole: 'Software Engineer' },
  ];

  const industries = [
    { name: 'Tech/SaaS', growth: '+15%', trend: '📈' },
    { name: 'Finance/FinTech', growth: '+12%', trend: '📊' },
    { name: 'Healthcare', growth: '+8%', trend: '📈' },
    { name: 'E-commerce', growth: '+10%', trend: '📈' },
    { name: 'Manufacturing', growth: '+3%', trend: '➡️' },
    { name: 'Education', growth: '+6%', trend: '📈' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */ }
      <Navbar />
      <div className="bg-gradient-to-r bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Salary Guide 2026</h1>
          <p className="text-xl text-orange-100">
            Know your worth and negotiate confidently
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Salary by Role */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Average Salaries by Role</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {salaryData.map((data, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg hover:border-orange-200 transition cursor-pointer"
                onClick={() => setSelectedRole(data.role)}
              >
                <div className="flex items-start justify-etween mb-2">
                  <h3 className="text-lg font-bold text-slate-900">{data.role}</h3>
                  <FiTrendingUp className="text-black text-xl" />
                </div>
                <p className="text-2xl font-bold text-black mb-2">{data.salary}</p>
                <p className="text-sm text-slate-600">{data.experience}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Salary by Location */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Salary by Location</h2>
          <p className="text-slate-600 mb-6">
            Location significantly impacts salary. Here's how major cities compare for a Software Engineer role:
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {locationSalaries.map((loc, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition"
              >
                <div className="flex items-center gap-2 mb-3">
                  <FiMapPin className="text-cyan-600 text-xl" />
                  <h3 className="text-lg font-bold text-slate-900">{loc.location}</h3>
                </div>
                <p className="text-2xl font-bold text-cyan-600 mb-2">{loc.multiplier}</p>
                <p className="text-sm text-slate-600">multiplier of base salary</p>
              </div>
            ))}
          </div>
        </section>

        {/* Salary Trends */}
        <section className="mb-16 bg-cyan-50 border-2 border-cyan-200 rounded-lg p-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Salary Trends by Industry</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {industries.map((industry, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-white border border-cyan-200 rounded-lg">
                <div>
                  <h3 className="font-bold text-slate-900">{industry.name}</h3>
                  <p className="text-sm text-slate-600">Growth in demand</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl">{industry.trend}</p>
                  <p className="text-lg font-bold text-green-600">{industry.growth}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Salary Factors */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Factors That Affect Your Salary</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white border border-slate-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">✅ Increases Salary</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Years of experience</li>
                <li>• Advanced certifications or degrees</li>
                <li>• In-demand technical skills</li>
                <li>• Leadership experience</li>
                <li>• Location (major tech hubs)</li>
                <li>• Company size and funding stage</li>
                <li>• Proven track record of results</li>
              </ul>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4">⚠️ May Decrease Salary</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Less than 1 year experience</li>
                <li>• Career gaps or inconsistent history</li>
                <li>• Entry-level or junior positions</li>
                <li>• Lower cost-of-living areas</li>
                <li>• Startup or early-stage companies</li>
                <li>• Outdated skills</li>
                <li>• Limited portfolio or references</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Negotiation Tips */}
        <section className="bg-orange-50 border-2 border-orange-200 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Salary Negotiation Tips</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-bold text-slate-900 mb-3">📊 Research</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• Check salary databases</li>
                <li>• Talk to peers in your industry</li>
                <li>• Review company Glassdoor reviews</li>
                <li>• Understand market rates</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-3">💼 Prepare</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• Document your achievements</li>
                <li>• Quantify your value</li>
                <li>• Know your minimum acceptable</li>
                <li>• Practice your pitch</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-3">🎯 Negotiate</h3>
              <ul className="text-sm text-slate-700 space-y-2">
                <li>• Wait for the offer first</li>
                <li>• Ask for a range, not a number</li>
                <li>• Negotiate benefits too</li>
                <li>• Get everything in writing</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SalaryGuide;
