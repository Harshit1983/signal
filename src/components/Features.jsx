import React from 'react';
import { Layout, Filter, Compass } from 'lucide-react';
import '../styles/features.css';

export default function Features() {
  const featureList = [
    {
      id: 1,
      title: 'One calm view',
      text: 'Stop jumping between tabs just to figure out what matters.',
      icon: Layout
    },
    {
      id: 2,
      title: 'Noise, filtered',
      text: 'Background updates stay out of the way until they actually need you.',
      icon: Filter
    },
    {
      id: 3,
      title: 'Attention with context',
      text: 'Understand not just what needs action, but why it matters.',
      icon: Compass
    }
  ];

  return (
    <section className="features-section" id="why-signal">
      <div className="container">
        <div className="features-header">
          <span className="eyebrow">Core Principles</span>
          <h2 className="features-title">Why Signal</h2>
          <p className="features-subtitle">
            Designed from the ground up to protect your focus and reduce cognitive strain.
          </p>
        </div>

        <div className="features-grid">
          {featureList.map((item) => {
            const IconComp = item.icon;
            return (
              <div key={item.id} className="feature-card">
                <div className="feature-icon-wrapper">
                  <IconComp size={22} strokeWidth={2} />
                </div>
                <h3 className="feature-card-title">{item.title}</h3>
                <p className="feature-card-text">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
