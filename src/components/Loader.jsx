import React, { useEffect, useState } from 'react';

const Loader = () => {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setFadeOut(true), 300);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 120);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[99999] bg-cred-black flex flex-col items-center justify-center transition-opacity duration-700 ${fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
    >
      <div className="relative mb-12">
        <div className="font-display text-8xl gold-text tracking-widest">CRED</div>
        <div className="absolute -inset-4 border border-cred-gold/10 animate-pulse" />
      </div>

      <div className="w-64 h-px bg-cred-border relative overflow-hidden">
        <div
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-cred-gold/60 to-cred-gold transition-all duration-300 ease-out"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      <div className="mt-4 font-mono text-xs text-cred-muted tracking-widest">
        {Math.min(Math.round(progress), 100)}%
      </div>

      <div className="mt-16 text-cred-muted text-xs tracking-[0.3em] uppercase font-body">
        Premium Experience Loading
      </div>
    </div>
  );
};

export default Loader;
