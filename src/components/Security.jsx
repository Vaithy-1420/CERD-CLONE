import React from 'react';
import useInView from './useInView';

const securityFeatures = [
  {
    icon: '🔐',
    title: '256-bit Encryption',
    description: 'Military-grade AES-256 encryption protects all your financial data and transactions at every layer.',
    badge: 'Bank Level',
  },
  {
    icon: '🛡️',
    title: 'RBI Compliant',
    description: 'Fully regulated by Reserve Bank of India. All operations adhere to strict financial compliance standards.',
    badge: 'Regulated',
  },
  {
    icon: '🔑',
    title: 'Zero Data Sale',
    description: 'Your personal and financial data is never sold to third parties. We profit from payments, not your privacy.',
    badge: 'Privacy First',
  },
  {
    icon: '👁️',
    title: 'Fraud Detection',
    description: 'Real-time AI monitoring flags suspicious transactions 24/7. Your account is protected round the clock.',
    badge: 'AI Powered',
  },
  {
    icon: '📱',
    title: '2FA Authentication',
    description: 'Multi-factor authentication with biometric and OTP ensures only you can access your account.',
    badge: 'Multi-Factor',
  },
  {
    icon: '☁️',
    title: 'Secure Cloud',
    description: 'Data stored on ISO-certified servers with regular penetration testing and security audits.',
    badge: 'ISO Certified',
  },
];

const Security = () => {
  const [ref, inView] = useInView();

  return (
    <section id="security" className="relative py-32 bg-cred-black overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-cred-gold/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div
          ref={ref}
          className={`mb-20 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-cred-gold" />
            <span className="font-mono text-xs text-cred-gold tracking-[0.3em] uppercase">Security First</span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <h2
              className={`section-heading transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '200ms' }}
            >
              <span className="block text-cred-white">Your trust,</span>
              <span className="block gold-text">guarded.</span>
            </h2>

            <div
              className={`lg:max-w-xs transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '400ms' }}
            >
              <p className="text-cred-muted leading-relaxed text-sm">
                Security isn't an afterthought at CRED — it's the foundation. 
                Every layer of our platform is built to be impenetrable.
              </p>
            </div>
          </div>
        </div>

        {/* Security features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {securityFeatures.map((feature, i) => (
            <div
              key={feature.title}
              className={`group relative p-6 border border-cred-border hover:border-cred-gold/30 transition-all duration-500 bg-cred-dark hover:bg-cred-card ${
                inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${i * 100 + 300}ms` }}
            >
              {/* Icon + Badge */}
              <div className="flex items-start justify-between mb-5">
                <div className="w-12 h-12 bg-cred-black border border-cred-border flex items-center justify-center text-xl group-hover:border-cred-gold/20 transition-colors">
                  {feature.icon}
                </div>
                <span className="font-mono text-xs text-cred-gold/60 border border-cred-gold/20 px-2 py-1 tracking-widest">
                  {feature.badge}
                </span>
              </div>

              <h3 className="text-cred-white font-semibold text-base mb-3 group-hover:text-cred-gold transition-colors">
                {feature.title}
              </h3>
              <p className="text-cred-muted text-sm leading-relaxed">
                {feature.description}
              </p>

              {/* Corner accent */}
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-cred-gold/0 group-hover:border-cred-gold/40 transition-all duration-300" />
            </div>
          ))}
        </div>

        {/* Security assurance banner */}
        <div
          className={`mt-12 border border-cred-gold/20 bg-cred-gold/5 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 transition-all duration-1000 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '900ms' }}
        >
          <div className="flex items-center gap-4">
            <div className="text-3xl">🔒</div>
            <div>
              <div className="text-cred-white font-semibold mb-1">
                Protected by bank-grade security infrastructure
              </div>
              <div className="text-cred-muted text-sm">
                Zero incidents since launch · SOC 2 Type II Certified · GDPR Compliant
              </div>
            </div>
          </div>
          <button className="neopop-btn-dark text-xs whitespace-nowrap shrink-0">
            Security Details
          </button>
        </div>
      </div>
    </section>
  );
};

export default Security;
