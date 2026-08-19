import React from 'react';
import '../styles/how-it-works.css';

export default function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Collect',
      text: 'Signal brings important updates into one calm view.'
    },
    {
      step: '02',
      title: 'Filter',
      text: 'It separates urgent signals from background noise.'
    },
    {
      step: '03',
      title: 'Focus',
      text: 'You see what needs your attention now, without everything competing for it.'
    }
  ];

  return (
    <section className="how-section" id="how-it-works">
      <div className="container">
        <div className="how-header">
          <span className="eyebrow">Architecture</span>
          <h2 className="how-title">How Signal Works</h2>
          <p className="how-subtitle">
            Three straightforward steps to transform constant interruptions into deliberate focus.
          </p>
        </div>

        <div className="how-grid">
          {steps.map((item) => (
            <div key={item.step} className="how-card">
              <div className="how-step-number">{item.step}</div>
              <h3 className="how-card-title">{item.title}</h3>
              <p className="how-card-text">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
