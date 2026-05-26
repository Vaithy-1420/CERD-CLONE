import React, { useEffect, useRef, useState } from 'react';

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 2400);
    const handleMouse = (e) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.width / 2) / rect.width,
        y: (e.clientY - rect.height / 2) / rect.height,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-cred-black bg-grid"
      id="hero"
    >
      {/* Animated background gradients */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 80% 60% at ${50 + mousePos.x * 10}% ${40 + mousePos.y * 10}%, rgba(200,169,110,0.08) 0%, transparent 70%)`,
          transition: 'background 0.3s ease',
        }}
      />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cred-gold/5 blur-[120px] animate-float pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-cred-red/5 blur-[100px] animate-float-delayed pointer-events-none" />

      {/* Decorative lines */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 flex flex-col gap-3 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="h-px bg-cred-gold/20"
            style={{ width: `${20 + i * 8}px`, transitionDelay: `${i * 100}ms` }}
          />
        ))}
      </div>

      {/* Badge */}
      <div
        className={`mb-8 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        style={{ transitionDelay: '100ms' }}
      >
        <div className="inline-flex items-center gap-3 border border-cred-gold/20 px-5 py-2 bg-cred-gold/5 backdrop-blur-sm ">
          <div className="w-1.5 h-1.5 rounded-full bg-cred-green animate-pulse" />
          <span className="font-mono text-xs text-cred-gold tracking-[0.3em] uppercase">
            Members Only · Est. 2018
          </span>
        </div>
      </div>

      {/* Main Heading */}
      <div className="text-center px-6 max-w-6xl mx-auto relative z-10">
        <h1
          className={`section-heading transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          style={{ transitionDelay: '200ms' }}
        >
          <span className="block text-cred-white">Good things</span>
          <span className="block gold-text">happen to</span>
          <span className="block text-cred-white">good people</span>
        </h1>

        <p
          className={`mt-8 text-cred-muted text-lg md:text-xl max-w-xl mx-auto font-body font-light leading-relaxed transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '400ms' }}
        >
          India's most rewarding credit card payment platform. 
          Built exclusively for those who deserve better.
        </p>

        <div
          className={`mt-12 flex flex-wrap items-center justify-center gap-4 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '600ms' }}
        >
          <button className="neopop-btn text-sm">
            Get Started
          </button>
          <button className="neopop-btn-dark text-sm">
            See How It Works
          </button>
        </div>
      </div>

      {/* Floating Credit Card Visual */}
      <div
        className={`mt-20 relative transition-all duration-1200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
        style={{ transitionDelay: '800ms' }}
      >
        <div className="relative animate-float">
          {/* Card glow */}
          <div className="absolute inset-0 bg-cred-gold/20 blur-3xl scale-110 rounded-2xl" />

          {/* Credit Card */}
          <div className="relative w-72 md:w-96 h-48 md:h-60 rounded-2xl overflow-hidden border border-cred-gold/20"
            style={{
              background: 'linear-gradient(135deg, #1a1208 0%, #2d1f0a 40%, #1a1208 100%)',
              boxShadow: '0 40px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(200,169,110,0.15), inset 0 1px 0 rgba(200,169,110,0.1)',
              transform: `perspective(800px) rotateX(${mousePos.y * -8}deg) rotateY(${mousePos.x * 8}deg)`,
              transition: 'transform 0.15s ease',
            }}
          >
            {/* Card shine */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                background: `radial-gradient(ellipse at ${50 + mousePos.x * 40}% ${30 + mousePos.y * 40}%, rgba(200,169,110,0.4) 0%, transparent 60%)`,
              }}
            />

            {/* Card content */}
            <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div className="font-display text-2xl gold-text tracking-widest">CRED</div>
                <div className="flex items-center gap-1">
                  <div className="w-7 h-7 rounded-full bg-cred-red/80 opacity-80" />
                  <div className="w-7 h-7 rounded-full bg-cred-gold/80 -ml-3 opacity-80" />
                </div>
              </div>

              {/* Chip */}
              <div className="w-10 h-8 rounded bg-gradient-to-br from-cred-gold/60 to-cred-gold/30 border border-cred-gold/20 flex items-center justify-center">
                <div className="w-6 h-5 grid grid-cols-3 gap-px">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="bg-cred-gold/30 rounded-sm" />
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono text-sm md:text-base text-cred-gold/70 tracking-[0.2em] mb-3">
                  4782 •••• •••• 9012
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-cred-muted text-xs mb-1 uppercase tracking-widest">Card Holder</div>
                    <div className="text-cred-white font-body font-medium text-sm">ALEX PREMIUM</div>
                  </div>
                  <div className="text-right">
                    <div className="text-cred-muted text-xs mb-1 uppercase tracking-widest">Expires</div>
                    <div className="text-cred-white font-mono text-sm">12/28</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reward popup */}
        <div
          className="absolute -right-4 md:-right-16 top-8 glass-card px-4 py-3 border border-cred-gold/20 animate-float-delayed"
          style={{ animationDelay: '1s' }}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-cred-green/20 flex items-center justify-center">
              <span className="text-cred-green text-xs">✓</span>
            </div>
            <div>
              <div className="text-white text-xs font-semibold">+500 CRED Coins</div>
              <div className="text-cred-muted text-xs">Bill paid successfully</div>
            </div>
          </div>
        </div>

        {/* Credit score popup */}
        <div
          className="absolute -left-4 md:-left-20 bottom-8 glass-card px-4 py-3 border border-cred-gold/20 animate-float"
          style={{ animationDelay: '2s' }}
        >
          <div className="flex items-center gap-3">
            <div className="relative w-10 h-10">
              <svg viewBox="0 0 36 36" className="w-10 h-10 -rotate-90">
                <circle cx="18" cy="18" r="16" fill="none" stroke="#222" strokeWidth="3" />
                <circle cx="18" cy="18" r="16" fill="none" stroke="#C8A96E" strokeWidth="3"
                  strokeDasharray={`${0.78 * 100} 100`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-cred-gold text-xs font-bold">781</span>
              </div>
            </div>
            <div>
              <div className="text-white text-xs font-semibold">Credit Score</div>
              <div className="text-cred-green text-xs">Excellent ↑</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="text-cred-muted text-xs tracking-widest uppercase">Scroll</div>
        <div className="w-px h-10 bg-gradient-to-b from-cred-gold/40 to-transparent" />
      </div>
    </section>
  );
};

export default Hero;
