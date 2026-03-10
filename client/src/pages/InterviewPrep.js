import React, { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

function InterviewPrep() {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      question: 'Tell me about yourself',
      answer:
        'Provide a brief overview of your professional background, highlighting relevant experience and skills. Focus on achievements and what makes you a good fit for the role. Keep it to 1-2 minutes.',
    },
    {
      question: 'Why do you want to work here?',
      answer:
        'Research the company thoroughly. Mention specific projects, values, or culture aspects that appeal to you. Connect your skills and goals to what the company needs.',
    },
    {
      question: 'What are your greatest strengths?',
      answer:
        'Choose 2-3 strengths relevant to the job. Provide specific examples demonstrating each strength. Use metrics when possible (e.g., "I increased sales by 30%").',
    },
    {
      question: 'What is your greatest weakness?',
      answer:
        'Choose a real weakness but one you\'re actively improving. Explain what you\'ve learned and the steps you\'re taking to overcome it. Show self-awareness and growth mindset.',
    },
    {
      question: 'Describe a challenging project and how you handled it',
      answer:
        'Use the STAR method: Situation, Task, Action, Result. Be specific with numbers and outcomes. Show problem-solving skills and teamwork.',
    },
    {
      question: 'Where do you see yourself in 5 years?',
      answer:
        'Be ambitious but realistic. Align your goals with the role and company. Show you\'ve thought about your career progression and are motivated for growth.',
    },
  ];

  const tips = [
    {
      category: 'Before the Interview',
      items: [
        'Research the company, its products, and recent news',
        'Review the job description and prepare examples from your experience',
        'Practice common questions with a friend or mirror',
        'Prepare questions to ask the interviewer',
        'Plan your outfit - dress one level more formal than company culture',
        'Get a good night\'s sleep and eat breakfast',
      ],
    },
    {
      category: 'During the Interview',
      items: [
        'Arrive 10-15 minutes early (for in-person) or 5 minutes before (for virtual)',
        'Make eye contact and offer a firm handshake',
        'Listen carefully to questions before answering',
        'Use the STAR method for behavioral questions',
        'Show enthusiasm and smile',
        'Take notes on important information shared',
      ],
    },
    {
      category: 'After the Interview',
      items: [
        'Send a thank you email within 24 hours',
        'Reference specific topics discussed in the conversation',
        'Reiterate your interest in the position',
        'Provide any additional information requested',
        'Follow up after a week if you haven\'t heard back',
        'Learn from the experience regardless of outcome',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Interview Preparation Guide</h1>
          <p className="text-xl text-green-100">
            Master the interview process and land your dream job
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Interview Tips */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Interview Tips</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {tips.map((tipSection, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition"
              >
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  {tipSection.category}
                </h3>
                <ul className="space-y-3">
                  {tipSection.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start gap-2 text-sm text-slate-600">
                      <span className="text-green-600 font-bold mt-1">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Common Questions */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Common Interview Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenFAQ(openFAQ === idx ? null : idx)}
                  className="w-full px-6 py-4 flex justify-between items-center hover:bg-slate-50 transition"
                >
                  <span className="font-semibold text-slate-900 text-left">
                    {faq.question}
                  </span>
                  {openFAQ === idx ? (
                    <FiChevronUp className="text-lg flex-shrink-0" />
                  ) : (
                    <FiChevronDown className="text-lg flex-shrink-0" />
                  )}
                </button>
                {openFAQ === idx && (
                  <div className="px-6 py-4 bg-cyan-50 border-t border-slate-200">
                    <p className="text-slate-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Technical Interview Tips */}
        <section className="mb-16 bg-cyan-50 border-2 border-cyan-200 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Technical Interview Preparation</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-bold text-slate-900 mb-3">🧠 Study Topics</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Data structures and algorithms</li>
                <li>• System design patterns</li>
                <li>• Common problems and solutions</li>
                <li>• Database design</li>
                <li>• API design principles</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-slate-900 mb-3">💻 Practice Tips</h3>
              <ul className="space-y-2 text-slate-700">
                <li>• Practice on LeetCode or HackerRank</li>
                <li>• Code by hand or on whiteboard</li>
                <li>• Explain your thought process</li>
                <li>• Optimize for time and space</li>
                <li>• Build a portfolio of projects</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Salary Negotiation */}
        <section>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Salary Negotiation Tips</h2>
          <div className="bg-white border border-slate-200 rounded-lg p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-slate-900 mb-4">Do's ✅</h3>
                <ul className="space-y-2 text-slate-700">
                  <li>• Research market rates for your role</li>
                  <li>• Provide a salary range, not a single number</li>
                  <li>• Negotiate after you receive an offer</li>
                  <li>• Negotiate the entire package (benefits, PTO, etc.)</li>
                  <li>• Get the offer in writing</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 mb-4">Don'ts ❌</h3>
                <ul className="space-y-2 text-slate-700">
                  <li>• Don't discuss salary too early</li>
                  <li>• Don't ask for more than market rate</li>
                  <li>• Don't accept the first offer immediately</li>
                  <li>• Don't be unprofessional or aggressive</li>
                  <li>• Don't lie about other offers</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default InterviewPrep;
