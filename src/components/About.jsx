import React from 'react';
import useInView from './useInView';

const About = () => {
  const [ref, inView] = useInView();
  const [ref2, inView2] = useInView();

  return (
    <section id="about" className="relative py-32 bg-cred-black overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dots opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Top label */}
        <div
          ref={ref}
          className={`flex items-center gap-4 mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
        >
          <div className="h-px w-12 bg-cred-gold" />
          <span className="font-mono text-xs text-cred-gold tracking-[0.3em] uppercase">
            The CRED Philosophy
          </span>
        </div>

        {/* Main content */}
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left – text */}
          <div>
            <h2
              className={`section-heading transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
              style={{ transitionDelay: '150ms' }}
            >
              <span className="block text-stroke">Not for</span>
              <span className="block text-cred-white">everyone.</span>
              <span className="block gold-text">For you.</span>
            </h2>

            <div
              className={`mt-10 space-y-6 text-cred-muted font-body text-lg leading-relaxed transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '300ms' }}
            >
              <p>
                CRED is a members-only financial platform designed exclusively for India's 
                most creditworthy individuals. We believe that trustworthy people deserve 
                to be rewarded — not just managed.
              </p>
              <p>
                Every time you pay your credit card bill through CRED, you earn CRED coins 
                that can be redeemed for exclusive rewards, cashback, and premium experiences 
                curated just for members.
              </p>
            </div>

            <div
              className={`mt-12 flex flex-col sm:flex-row gap-8 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '450ms' }}
            >
              {[
                { label: 'Minimum Credit Score', value: '750+' },
                { label: 'Membership Fee', value: 'Zero' },
              ].map((item) => (
                <div key={item.label} className="border-l-2 border-cred-gold pl-6">
                  <div className="text-cred-muted text-xs uppercase tracking-widest mb-1">{item.label}</div>
                  <div className="font-display text-4xl gold-text">{item.value}</div>
                </div>
              ))}
            </div>

            <div
              className={`mt-10 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '600ms' }}
            >
              <button className="neopop-btn text-xs">
                Check Your Eligibility
              </button>
            </div>
          </div>

          {/* Right – visual card stack */}
          <div ref={ref2} className="relative flex items-center justify-center min-h-96">

            {/* Stacked membership cards */}
            {[
              { rotate: -6, y: 24, opacity: 0.4, delay: 0 },
              { rotate: -3, y: 12, opacity: 0.65, delay: 100 },
              { rotate: 0, y: 0, opacity: 1, delay: 200 },
            ].map((card, i) => (
              <div
                key={i}
                className={`absolute w-72 md:w-80 h-44 md:h-52 rounded-xl border transition-all duration-1000 ${
                  inView2 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                }`}
                style={{
                  transform: `rotate(${card.rotate}deg) translateY(${card.y}px)`,
                  opacity: inView2 ? card.opacity : 0,
                  transitionDelay: `${card.delay + 200}ms`,
                  background: i === 2
                    ? 'linear-gradient(135deg, #1a1208 0%, #2d1f0a 100%)'
                    : `rgba(22,22,22,${0.5 + i * 0.2})`,
                  borderColor: i === 2 ? 'rgba(200,169,110,0.3)' : 'rgba(255,255,255,0.05)',
                  boxShadow: i === 2 ? '0 30px 60px rgba(0,0,0,0.5)' : 'none',
                  zIndex: i,
                }}
              >
                {i === 2 && (
                  <div className="p-6 h-full flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <div className="font-display text-xl gold-text tracking-widest">CRED</div>
                      <div className="text-cred-muted text-xs font-mono tracking-widest">PLATINUM</div>
                    </div>
                    <div>
                      <div className="text-cred-muted text-xs mb-1 tracking-widest uppercase">Member</div>
                      <div className="text-cred-white font-semibold">ALEX PREMIUM</div>
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-cred-muted text-xs mb-1">CRED Score</div>
                        <div className="text-cred-gold font-mono text-lg">820</div>
                      </div>
                      <div className="text-cred-gold/40 text-right text-xs font-mono">
                        Since 2021
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Trust badge */}
            <div
              className={`absolute -bottom-8 -right-4 md:-right-8 glass-card border border-cred-gold/20 p-4 transition-all duration-1000 ${inView2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '600ms' }}
            >
              <div className="flex items-center gap-3">
                <div className="text-2xl">🛡️</div>
                <div>
                  <div className="text-white text-sm font-semibold">RBI Regulated</div>
                  <div className="text-cred-muted text-xs">Bank-grade security</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
