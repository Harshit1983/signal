import React from 'react';
import { ArrowRight } from 'lucide-react';
import '../styles/final-cta.css';

export default function FinalCTA() {
  const scrollToDemo = (e) => {
    e.preventDefault();
    const demoElement = document.getElementById('demo');
    if (demoElement) {
      demoElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="final-cta-section">
      <div className="container">
        <div className="final-cta-box">
          <h2 className="final-cta-heading">Make room for what matters.</h2>
          <p className="final-cta-supporting">
            See your work without letting every update demand your attention.
          </p>
          <a href="#demo" className="btn-primary final-cta-btn" onClick={scrollToDemo}>
            See Your Signal
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
