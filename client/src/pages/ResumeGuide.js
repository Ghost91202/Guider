import React from 'react';
import { FiDownload, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import Navbar from '../components/Navbar';

function ResumeGuide() {
  const tips = [
    {
      title: 'How to Write a Strong Resume',
      points: [
        'Use a clear, professional format with consistent styling',
        'Include a compelling professional summary or objective',
        'Highlight achievements with quantifiable results',
        'Use action verbs like "achieved", "led", "implemented"',
        'Keep it to one page (2 pages for highly experienced)',
        'Use keywords from job descriptions',
      ],
    },
    {
      title: 'Resume Formatting Tips',
      points: [
        'Use professional fonts like Arial, Calibri, or Times New Roman',
        'Maintain 1-inch margins on all sides',
        'Use consistent bullet points and spacing',
        'Organize sections clearly: Contact, Summary, Experience, Education, Skills',
        'Save as PDF to preserve formatting',
        'Keep file size under 5MB',
      ],
    },
    {
      title: 'Resume Mistakes to Avoid',
      points: [
        'Typos and grammatical errors',
        'Excessive personal information',
        'Irrelevant job experiences',
        'Vague descriptions without metrics',
        'Overloading with technical jargon',
        'Outdated or unprofessional email address',
      ],
    },
  ];

  const sections = [
    { icon: '📞', title: 'Contact Information', content: 'Full name, phone, email, LinkedIn, location' },
    { icon: '📝', title: 'Professional Summary', content: 'Brief overview of your skills and career goals (2-3 lines)' },
    { icon: '💼', title: 'Work Experience', content: 'List jobs in reverse chronological order with achievements' },
    { icon: '🎓', title: 'Education', content: 'Degree, institution, graduation date, GPA (if 3.5+)' },
    { icon: '🛠️', title: 'Skills', content: 'Relevant technical and soft skills grouped by category' },
    { icon: '🏆', title: 'Certifications', content: 'Professional certifications, licenses, or online courses' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Resume Guide</h1>
          <p className="text-xl text-purple-100">
            Create a resume that gets noticed by recruiters
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Essential Sections */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Resume Sections</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sections.map((section, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-lg p-6 hover:shadow-lg transition"
              >
                <div className="text-4xl mb-3">{section.icon}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{section.title}</h3>
                <p className="text-slate-600">{section.content}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tips Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Expert Tips</h2>
          <div className="space-y-8">
            {tips.map((section, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-lg p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.points.map((point, pidx) => (
                    <li key={pidx} className="flex items-start gap-3">
                      <FiCheckCircle className="text-green-500 text-lg flex-shrink-0 mt-1" />
                      <span className="text-slate-600">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Common Resume Mistakes */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Common Mistakes to Avoid</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-8">
            <div className="space-y-4">
              {[
                'Using an unprofessional email address (e.g., partyguy123@email.com)',
                'Including a photo (unless specifically requested)',
                'Using too many colors or fonts',
                'Inconsistent date formats',
                'Lies or exaggerations about your experience',
                'Leaving gaps in employment without explanation',
                'Using generic objectives instead of tailored summaries',
                'Not proofreading for typos and grammar errors',
              ].map((mistake, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <FiAlertCircle className="text-red-500 text-lg flex-shrink-0 mt-1" />
                  <span className="text-slate-700">{mistake}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Download Templates */}
        <section className="bg-cyan-50 border-2 border-cyan-200 rounded-lg p-8 text-center mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Resume Templates</h2>
          <p className="text-slate-600 mb-6">
            Download professional resume templates to jumpstart your resume writing.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-cyan-600 text-white px-6 py-3 rounded-lg hover:bg-cyan-700 font-semibold transition inline-flex items-center gap-2">
              <FiDownload /> Modern Template
            </button>
            <button className="bg-white border-2 border-cyan-600 text-cyan-600 px-6 py-3 rounded-lg hover:bg-cyan-50 font-semibold transition inline-flex items-center gap-2">
              <FiDownload /> Classic Template
            </button>
            <button className="bg-white border-2 border-cyan-600 text-cyan-600 px-6 py-3 rounded-lg hover:bg-cyan-50 font-semibold transition inline-flex items-center gap-2">
              <FiDownload /> ATS-Optimized Template
            </button>
          </div>
        </section>

        {/* Example Resume */}
        <section>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Resume Example</h2>
          <div className="bg-white border border-slate-300 rounded-lg p-8 font-mono text-sm">
            <div className="text-center mb-6">
              <div className="text-lg font-bold">ALEX JOHNSON</div>
              <div className="text-xs text-slate-600">San Francisco, CA | (555) 123-4567 | alex.johnson@email.com | linkedin.com/in/alexjohnson</div>
            </div>

            <div className="mb-4 border-t border-slate-300 pt-4">
              <div className="font-bold">PROFESSIONAL SUMMARY</div>
              <div className="text-xs mt-2">Experienced Full Stack Developer with 5+ years building scalable web applications. Proficient in React, Node.js, and cloud technologies. Proven track record of delivering projects 15% faster than deadlines.</div>
            </div>

            <div className="mb-4 border-t border-slate-300 pt-4">
              <div className="font-bold">WORK EXPERIENCE</div>
              <div className="text-xs mt-2">
                <div className="font-bold">Senior Developer | TechCorp | 2023 - Present</div>
                <div className="text-slate-600">• Led development of customer dashboard, increasing user engagement by 40%</div>
                <div className="text-slate-600">• Mentored 3 junior developers and improved code quality by 25%</div>
              </div>
            </div>

            <div className="border-t border-slate-300 pt-4">
              <div className="font-bold">SKILLS</div>
              <div className="text-xs mt-2">• Languages: JavaScript, Python, SQL • Frontend: React, Vue.js • Backend: Node.js, Django</div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ResumeGuide;
