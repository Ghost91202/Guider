import React, { useState } from 'react';
import { FiMail, FiPhone, FiMapPin, FiLinkedin, FiTwitter, FiGithub } from 'react-icons/fi';
import Navbar from '../components/Navbar';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */ }
      <Navbar />
      <div className="bg-gradient-to-r bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-cyan-100">
            We're here to help. Reach out anytime.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Email */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 text-center hover:shadow-lg transition">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-cyan-100 rounded-lg mb-4">
              <FiMail className="text-2xl text-cyan-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Email</h3>
            <p className="text-slate-600 mb-4">hello@guider.com</p>
            <p className="text-sm text-slate-500">We typically respond within 24 hours</p>
          </div>

          {/* Phone */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 text-center hover:shadow-lg transition">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
              <FiPhone className="text-2xl text-purple-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Phone</h3>
            <p className="text-slate-600 mb-4">+1 (555) 123-4567</p>
            <p className="text-sm text-slate-500">Mon-Fri, 9 AM to 6 PM EST</p>
          </div>

          {/* Address */}
          <div className="bg-white border border-slate-200 rounded-lg p-6 text-center hover:shadow-lg transition">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
              <FiMapPin className="text-2xl text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Office</h3>
            <p className="text-slate-600 mb-4">
              123 Tech Street<br />
              San Francisco, CA 94105
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Contact Form */}
          <div className="bg-white border border-slate-200 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-600"
                  required
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-cyan-600 text-white py-3 rounded-lg hover:bg-cyan-700 font-semibold transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* FAQ & Social */}
          <div>
            <div className="bg-white border border-slate-200 rounded-lg p-8 mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Quick Links</h2>
              <ul className="space-y-3">
                <li>
                  <a href="/privacy" className="text-cyan-600 hover:text-cyan-700 font-semibold">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="/terms" className="text-cyan-600 hover:text-cyan-700 font-semibold">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="/resources" className="text-cyan-600 hover:text-cyan-700 font-semibold">
                    Career Resources
                  </a>
                </li>
                <li>
                  <a href="/jobs" className="text-cyan-600 hover:text-cyan-700 font-semibold">
                    Browse Jobs
                  </a>
                </li>
              </ul>
            </div>

            <div className="bg-cyan-50 border-2 border-cyan-200 rounded-lg p-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Follow Us</h2>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="inline-flex items-center justify-center w-12 h-12 bg-white border border-cyan-200 rounded-lg hover:bg-cyan-600 hover:text-white transition"
                >
                  <FiLinkedin className="text-xl" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center w-12 h-12 bg-white border border-cyan-200 rounded-lg hover:bg-cyan-600 hover:text-white transition"
                >
                  <FiTwitter className="text-xl" />
                </a>
                <a
                  href="#"
                  className="inline-flex items-center justify-center w-12 h-12 bg-white border border-cyan-200 rounded-lg hover:bg-cyan-600 hover:text-white transition"
                >
                  <FiGithub className="text-xl" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
