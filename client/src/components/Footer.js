import React from 'react';
import { Link } from 'react-router-dom';
import { FiLinkedin, FiTwitter, FiGithub, FiMail } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Main Footer Content */}
      <div className="container">
        <div className="footer-grid">
          {/* Brand & Social */}
          <div>
            <div className="footer-brand">Guider</div>
            <p className="footer-description">
              Connecting talent with opportunity. Learn, grow, and succeed.
            </p>
            <div className="footer-social">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="Twitter"
              >
                <FiTwitter />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                aria-label="GitHub"
              >
                <FiGithub />
              </a>
              <a
                href="mailto:hello@guider.com"
                className="footer-social-link"
                aria-label="Email"
              >
                <FiMail />
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="footer-section-title">Product</h3>
            <ul className="footer-links">
              <li>
                <Link to="/jobs">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/companies-list">
                  Companies
                </Link>
              </li>
              <li>
                <Link to="/learning">
                  Learning
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="footer-section-title">Resources</h3>
            <ul className="footer-links">
              <li>
                <Link to="/career-tips">
                  Career Tips
                </Link>
              </li>
              <li>
                <Link to="/resume-guide">
                  Resume Guide
                </Link>
              </li>
              <li>
                <Link to="/interview-prep">
                  Interview Prep
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="footer-section-title">Company</h3>
            <ul className="footer-links">
              <li>
                <Link to="/about">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/privacy">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="footer-divider"></div>

      {/* Bottom Footer */}
      <div className="container">
        <div className="footer-bottom">
          <div>© {currentYear} Guider. All rights reserved.</div>
          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/cookies">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
