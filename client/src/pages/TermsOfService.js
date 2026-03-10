import React from 'react';

function TermsOfService() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Terms of Service</h1>
          <p className="text-cyan-100">Last updated: March 5, 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white border border-slate-200 rounded-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Agreement to Terms</h2>
            <p className="text-slate-700 leading-relaxed">
              By accessing and using Guider (the "Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Use License</h2>
            <p className="text-slate-700 mb-4">Permission is granted to temporarily download one copy of the materials (information or software) on the Guider website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
            <ul className="space-y-2 text-slate-700">
              <li>• Modify or copy the materials</li>
              <li>• Use the materials for any commercial purpose or for any public display</li>
              <li>• Attempt to decompile or reverse engineer any software contained on the website</li>
              <li>• Remove any copyright or other proprietary notations from the materials</li>
              <li>• Transfer the materials to another person or "mirror" the materials on any other server</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Recruiter Responsibilities</h2>
            <p className="text-slate-700 mb-4">As a recruiter, you agree to:</p>
            <ul className="space-y-2 text-slate-700">
              <li>• Post accurate and truthful job listings</li>
              <li>• Not discriminate based on race, color, religion, gender, or other protected characteristics</li>
              <li>• Respect candidate privacy and confidentiality</li>
              <li>• Provide fair compensation as described in job postings</li>
              <li>• Not use candidate data for purposes other than hiring</li>
              <li>• Comply with all applicable employment laws</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Candidate Responsibilities</h2>
            <p className="text-slate-700 mb-4">As a job seeker, you agree to:</p>
            <ul className="space-y-2 text-slate-700">
              <li>• Provide accurate and truthful information in your profile and applications</li>
              <li>• Not spam or harass recruiters or other users</li>
              <li>• Not apply for jobs you are not genuinely interested in</li>
              <li>• Respect intellectual property rights of others</li>
              <li>• Not engage in unlawful or unethical conduct</li>
              <li>• Maintain the confidentiality of sensitive information shared by employers</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Disclaimer of Warranties</h2>
            <p className="text-slate-700 leading-relaxed">
              The materials on Guider's website are provided on an 'as is' basis. Guider makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Limitations of Liability</h2>
            <p className="text-slate-700 leading-relaxed">
              In no event shall Guider or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Guider's website, even if Guider or an authorized representative has been notified orally or in writing of the possibility of such damage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Account Suspension & Termination</h2>
            <p className="text-slate-700 mb-4">Guider may suspend or terminate your account if:</p>
            <ul className="space-y-2 text-slate-700">
              <li>• You violate these Terms of Service</li>
              <li>• You provide false or misleading information</li>
              <li>• You engage in harassment or abusive behavior</li>
              <li>• Your account is used for illegal activities</li>
              <li>• You violate intellectual property rights</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Intellectual Property Rights</h2>
            <p className="text-slate-700 leading-relaxed">
              All content including text, graphics, logos, images, and software is the property of Guider or its content suppliers and is protected by international copyright laws. You may not reproduce, distribute, transmit, or display any content without prior written permission from Guider.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Limitation of Liability</h2>
            <p className="text-slate-700 mb-4">Guider shall not be liable for:</p>
            <ul className="space-y-2 text-slate-700">
              <li>• Job descriptions or recruiter information accuracy</li>
              <li>• Employment disputes between users</li>
              <li>• Unauthorized access or data breaches beyond our control</li>
              <li>• Third-party service failures</li>
              <li>• Lost wages or employment opportunities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Governing Law</h2>
            <p className="text-slate-700">
              These terms and conditions are governed by and construed in accordance with the laws of the United States, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Changes to Terms</h2>
            <p className="text-slate-700">
              Guider reserves the right to revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Information</h2>
            <p className="text-slate-700">
              If you have questions about these Terms of Service, please contact us at: <strong>legal@guider.com</strong>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default TermsOfService;
