import React from 'react';
import useInView from './useInView';

const steps = [
  {
    number: '01',
    title: 'Check Eligibility',
    description: 'Enter your credit score. CRED is exclusively for those with a score of 750 and above — the most trustworthy borrowers.',
    icon: '🔍',
  },
  {
    number: '02',
    title: 'Get Approved',
    description: 'Instant verification with zero documentation. Your credit history does the talking. Get approved in under 60 seconds.',
    icon: '✅',
  },
  {
    number: '03',
    title: 'Add Your Cards',
    description: 'Add all your credit cards from any Indian bank. We support 1000+ credit cards across all major issuers.',
    icon: '💳',
  },
  {
    number: '04',
    title: 'Pay & Earn',
    description: 'Pay your bills, earn CRED coins on every transaction. Redeem for exclusive rewards curated just for you.',
    icon: '🪙',
  },
];

const HowItWorks = () => {
  const [ref, inView] = useInView();

  return (
    <section className="relative py-32 bg-cred-black overflow-hidden">
      {/* Decorative vertical line */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cred-gold/20 to-transparent hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>

        <div className="text-center mb-20">
          <div
            className={`inline-flex items-center gap-4 mb-6 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          >
            <div className="h-px w-12 bg-cred-gold" />
            <span className="font-mono text-xs text-cred-gold tracking-[0.3em] uppercase">The Process</span>
            <div className="h-px w-12 bg-cred-gold" />
          </div>

          <h2
            className={`section-heading transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <span className="block text-cred-white">How it</span>
            <span className="block gold-text">works</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connecting line on desktop */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-transparent via-cred-gold/30 to-transparent" />

          {steps.map((step, i) => (
            <div
              key={step.number}
              className={`relative text-center transition-all duration-800 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
              style={{ transitionDelay: `${i * 150 + 300}ms` }}
            >
              {/* Number badge */}
              <div className="relative inline-flex items-center justify-center mb-8">
                <div className="w-16 h-16 border border-cred-gold/30 bg-cred-dark flex items-center justify-center relative z-10 transition-all duration-300 hover:border-cred-gold/60 hover:bg-cred-gold/5">
                  <span className="text-2xl">{step.icon}</span>
                </div>
                <div className="absolute -top-3 -right-3 font-mono text-xs text-cred-gold/40 tracking-widest">
                  {step.number}
                </div>
              </div>

              <h3 className="font-display text-2xl text-cred-white mb-4">{step.title}</h3>
              <p className="text-cred-muted text-sm leading-relaxed">{step.description}</p>

              {/* Arrow for mobile */}
              {i < steps.length - 1 && (
                <div className="lg:hidden flex justify-center mt-6 text-cred-gold/30 text-2xl">↓</div>
              )}
            </div>
          ))}
        </div>

        {/* CTA block */}
        <div
          className={`mt-20 relative border border-cred-border p-8 md:p-12 text-center overflow-hidden transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
          style={{ transitionDelay: '800ms' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cred-gold/5 via-transparent to-cred-gold/5" />
          <div className="relative">
            <p className="font-mono text-xs text-cred-gold tracking-widest mb-4 uppercase">Ready to join?</p>
            <h3 className="font-display text-4xl md:text-6xl text-cred-white mb-6">
              Start your CRED journey
            </h3>
            <button className="neopop-btn text-xs">
              Check My Score
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
