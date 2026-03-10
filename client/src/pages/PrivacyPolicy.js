import React from 'react';

function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-gradient-to-r bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-cyan-100">Last updated: March 5, 2026</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white border border-slate-200 rounded-lg p-8 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Introduction</h2>
            <p className="text-slate-700 leading-relaxed">
              Guider ("Company," "we," or "us") values your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Information We Collect</h2>
            <p className="text-slate-700 mb-4">We collect information in the following ways:</p>
            <ul className="space-y-2 text-slate-700">
              <li><strong>Personal Information:</strong> Name, email address, phone number, location, resume, work history</li>
              <li><strong>Account Information:</strong> Username, password, profile data, preferences</li>
              <li><strong>Usage Information:</strong> Pages visited, time spent, clicks, search queries</li>
              <li><strong>Device Information:</strong> IP address, browser type, device type, operating system</li>
              <li><strong>Cookies:</strong> Small files stored on your device to enhance user experience</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">How We Use Your Information</h2>
            <p className="text-slate-700 mb-4">We use the information we collect for:</p>
            <ul className="space-y-2 text-slate-700">
              <li>• Providing and maintaining our services</li>
              <li>• Processing job applications and communications</li>
              <li>• Personalizing your experience</li>
              <li>• Sending newsletters and promotional content</li>
              <li>• Improving our website and services</li>
              <li>• Complying with legal obligations</li>
              <li>• Detecting and preventing fraud</li>
              <li>• Analyzing usage patterns and trends</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Data Sharing</h2>
            <p className="text-slate-700 mb-4">We may share your information with:</p>
            <ul className="space-y-2 text-slate-700">
              <li><strong>Service Providers:</strong> Third parties who assist in operating our website and conducting business</li>
              <li><strong>Recruiters:</strong> Companies you apply to or that search our database</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Partners:</strong> Selected partners who may offer relevant services</li>
            </ul>
            <p className="text-slate-700 mt-4">We never sell your personal information to third parties.</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Data Security</h2>
            <p className="text-slate-700 leading-relaxed">
              We implement industry-standard security measures including encryption, firewalls, and secure servers to protect your personal information. However, no method of transmission over the internet is 100% secure. While we strive to protect your data, we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Your Rights</h2>
            <p className="text-slate-700 mb-4">You have the right to:</p>
            <ul className="space-y-2 text-slate-700">
              <li>• Request access to your personal information</li>
              <li>• Correct inaccurate information</li>
              <li>• Request deletion of your data</li>
              <li>• Opt-out of marketing communications</li>
              <li>• Withdraw consent at any time</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Cookies</h2>
            <p className="text-slate-700 mb-2">
              Our website uses cookies to enhance your experience. You can control cookies through your browser settings. Disabling cookies may affect website functionality.
            </p>
            <p className="text-slate-700">
              We use cookies for: user authentication, preferences, analytics, and personalization.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Contact Us</h2>
            <p className="text-slate-700">
              If you have questions about this Privacy Policy or our privacy practices, please contact us at: <strong>privacy@guider.com</strong>
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Changes to This Policy</h2>
            <p className="text-slate-700">
              We may update this Privacy Policy from time to time. We will notify you of significant changes via email or through our website.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPolicy;
