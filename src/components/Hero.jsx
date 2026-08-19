import React from 'react';
import { ArrowRight, AlertCircle, MessageSquare, CheckCircle2 } from 'lucide-react';
import '../styles/hero.css';

export default function Hero() {
  const scrollToDemo = (e) => {
    e.preventDefault();
    const demoElement = document.getElementById('demo');
    if (demoElement) {
      demoElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero-section">
      <div className="container">
        {/* Main Hero Header Content */}
        <div className="hero-content">
          <span className="eyebrow">Attention, Simplified</span>
          
          <h1 className="hero-headline">
            Not everything deserves <span>your attention.</span>
          </h1>
          
          <p className="hero-supporting">
            Signal cuts through the noise and gives you a clear view of what actually needs you right now.
          </p>

          <div className="hero-cta-wrapper">
            <a href="#demo" className="btn-primary hero-cta-btn" onClick={scrollToDemo}>
              See Your Signal
              <ArrowRight size={18} />
            </a>
          </div>
        </div>

        {/* Product Interface Preview Mockup */}
        <div className="hero-preview-container">
          <div className="hero-preview-glow" />
          
          <div className="hero-preview-card">
            <div className="hero-preview-header">
              <div className="hero-preview-dots">
                <span className="hero-dot" />
                <span className="hero-dot" />
                <span className="hero-dot" />
              </div>
              <span className="hero-preview-title">SIGNAL // ATTENTION DASHBOARD</span>
              <div style={{ width: 30 }} />
            </div>

            <div className="hero-preview-body">
              <div className="hero-preview-status">
                <div className="hero-preview-status-text">
                  <span className="hero-pulse-dot" />
                  <span>3 Active Signals Requiring Action</span>
                </div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)' }}>
                  Filtered: 44 background noise items
                </span>
              </div>

              <div className="hero-preview-items">
                {/* Item 1 */}
                <div className="hero-preview-item">
                  <div className="hero-item-left">
                    <div className="hero-item-icon high">
                      <AlertCircle size={16} />
                    </div>
                    <div className="hero-item-details">
                      <div className="hero-item-title">Project deadline tomorrow</div>
                      <div className="hero-item-subtitle">Needs your attention today</div>
                    </div>
                  </div>
                  <span className="hero-item-badge high">High Priority</span>
                </div>

                {/* Item 2 */}
                <div className="hero-preview-item">
                  <div className="hero-item-left">
                    <div className="hero-item-icon med">
                      <MessageSquare size={16} />
                    </div>
                    <div className="hero-item-details">
                      <div className="hero-item-title">2 messages need replies</div>
                      <div className="hero-item-subtitle">Waiting for your response</div>
                    </div>
                  </div>
                  <span className="hero-item-badge med">Medium Priority</span>
                </div>

                {/* Item 3 */}
                <div className="hero-preview-item">
                  <div className="hero-item-left">
                    <div className="hero-item-icon low">
                      <CheckCircle2 size={16} />
                    </div>
                    <div className="hero-item-details">
                      <div className="hero-item-title">Everything else can wait</div>
                      <div className="hero-item-subtitle">Nothing else requires action right now</div>
                    </div>
                  </div>
                  <span className="hero-item-badge low">Low Urgency</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
