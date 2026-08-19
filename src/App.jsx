import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SignalDemo from './components/SignalDemo';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import HonestSection from './components/HonestSection';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import EasterEgg from './components/EasterEgg';
import './styles/global.css';

export default function App() {
  useEffect(() => {
    // Subtle IntersectionObserver for section scroll reveals
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('.fade-in-section');
    sections.forEach((sec) => observer.observe(sec));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="app-root">
      <Navbar />
      <main>
        <Hero />
        <SignalDemo />
        <HowItWorks />
        <Features />
        <HonestSection />
        <FinalCTA />
      </main>
      <Footer />
      <EasterEgg />
    </div>
  );
}
