import React, { useState } from 'react';
import { Menu, X, Radio } from 'lucide-react';
import '../styles/navbar.css';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        {/* Brand Logo & Wordmark */}
        <a href="#" className="navbar-logo" aria-label="Signal Homepage">
          <div className="navbar-logo-icon">
            <Radio size={18} strokeWidth={2.5} />
          </div>
          <span>Signal</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="navbar-links" aria-label="Main Navigation">
          <a
            href="#how-it-works"
            className="navbar-link"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('how-it-works');
            }}
          >
            How It Works
          </a>
          <a
            href="#why-signal"
            className="navbar-link"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('why-signal');
            }}
          >
            Why Signal
          </a>
          <a
            href="#honest-section"
            className="navbar-link"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('honest-section');
            }}
          >
            About
          </a>
        </nav>

        {/* Right Actions & Mobile Hamburger */}
        <div className="navbar-actions">
          <a
            href="#demo"
            className="btn-primary"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('demo');
            }}
          >
            See Your Signal
          </a>
          <button
            className="navbar-toggle"
            onClick={toggleMobileMenu}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="mobile-menu">
          <a
            href="#how-it-works"
            className="mobile-menu-link"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('how-it-works');
            }}
          >
            How It Works
          </a>
          <a
            href="#why-signal"
            className="mobile-menu-link"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('why-signal');
            }}
          >
            Why Signal
          </a>
          <a
            href="#honest-section"
            className="mobile-menu-link"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('honest-section');
            }}
          >
            About
          </a>
          <a
            href="#demo"
            className="btn-primary mobile-menu-cta"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('demo');
            }}
          >
            See Your Signal
          </a>
        </div>
      )}
    </header>
  );
}
