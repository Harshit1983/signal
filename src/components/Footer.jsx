import React from 'react';
import { Radio } from 'lucide-react';
import '../styles/footer.css';

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Left Column: Brand & Statement */}
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <Radio size={16} strokeWidth={2.5} />
              </div>
              <span>Signal</span>
            </div>
            <p className="footer-statement">
              Signal is a calm attention dashboard designed to reduce information overload and show you what actually requires your focus right now.
            </p>
          </div>

          {/* Right Column: Navigation Links */}
          <div className="footer-links-column">
            <h4 className="footer-column-title">Navigation</h4>
            <a
              href="#how-it-works"
              className="footer-link"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('how-it-works');
              }}
            >
              How It Works
            </a>
            <a
              href="#why-signal"
              className="footer-link"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('why-signal');
              }}
            >
              Why Signal
            </a>
            <a
              href="#honest-section"
              className="footer-link"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('honest-section');
              }}
            >
              About
            </a>
          </div>
        </div>

        {/* Bottom Note */}
        <div className="footer-bottom">
          <p className="footer-note">
            Signal is a product concept created to explore a calmer approach to digital attention.
          </p>
          <span className="footer-copy">© {new Date().getFullYear()} Signal Concept</span>
        </div>
      </div>
    </footer>
  );
}
