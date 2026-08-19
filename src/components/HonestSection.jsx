import React from 'react';
import '../styles/honest-section.css';

export default function HonestSection() {
  return (
    <section className="honest-section" id="honest-section">
      <div className="container honest-container">
        <div className="honest-card">
          <span className="eyebrow">Product Philosophy</span>
          <h2 className="honest-title">Built for clarity, not more notifications.</h2>
          <p className="honest-text">
            Signal is a concept for a calmer way to manage digital attention. It doesn't promise to do more. It helps you see what deserves your focus.
          </p>
        </div>
      </div>
    </section>
  );
}
