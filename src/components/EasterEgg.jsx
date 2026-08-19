import React, { useEffect, useState } from 'react';
import { VolumeX, X } from 'lucide-react';
import '../styles/easter-egg.css';

const KONAMI_CODE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a'
];

export default function EasterEgg() {
  const [keySequence, setKeySequence] = useState([]);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expectedKey = KONAMI_CODE[keySequence.length];

      if (key === expectedKey || key === expectedKey.toLowerCase()) {
        const nextSequence = [...keySequence, expectedKey];
        setKeySequence(nextSequence);

        if (nextSequence.length === KONAMI_CODE.length) {
          setShowToast(true);
          setKeySequence([]);
        }
      } else {
        // Reset sequence if wrong key pressed
        setKeySequence([]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keySequence]);

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => {
        setShowToast(false);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  if (!showToast) return null;

  return (
    <div className="easter-egg-toast" role="status">
      <VolumeX className="easter-egg-icon" size={20} />
      <span className="easter-egg-text">
        Noise level: 0%. You found the quiet mode.
      </span>
      <button
        className="easter-egg-close"
        onClick={() => setShowToast(false)}
        aria-label="Close notification"
      >
        <X size={16} />
      </button>
    </div>
  );
}
