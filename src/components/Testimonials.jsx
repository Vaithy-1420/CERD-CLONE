import React, { useState, useEffect } from 'react';
import useInView from './useInView';

const testimonials = [
  {
    name: 'Arjun Mehta',
    role: 'Investment Banker · Mumbai',
    score: '812',
    text: 'CRED has completely changed how I manage my credit cards. I\'ve earned over 50,000 coins in the last year and redeemed them for business class upgrades. The UX is absolutely premium.',
    coins: '52,400',
    since: '2021',
    avatar: 'AM',
  },
  {
    name: 'Priya Sharma',
    role: 'Startup Founder · Bangalore',
    score: '789',
    text: 'The credit score tracking alone is worth it. But earning coins on every bill payment and redeeming for exclusive experiences — that\'s the CRED magic. Highly recommended.',
    coins: '38,200',
    since: '2022',
    avatar: 'PS',
  },
  {
    name: 'Rohan Kapoor',
    role: 'Senior Engineer · Hyderabad',
    score: '823',
    text: 'I\'ve been a CRED member since 2020. The exclusive deals on the CRED store are unmatched. Got a premium smartwatch at 40% off last month. The platform keeps getting better.',
    coins: '89,100',
    since: '2020',
    avatar: 'RK',
  },
  {
    name: 'Ananya Reddy',
    role: 'Consultant · Chennai',
    score: '801',
    text: 'CRED Protect gave me peace of mind about my financial data. The interface is beautiful, the support is responsive, and the rewards are genuinely valuable. 10/10.',
    coins: '21,600',
    since: '2022',
    avatar: 'AR',
  },
  {
    name: 'Vikram Singh',
    role: 'Doctor · Delhi',
    score: '856',
    text: 'Managing 4 credit cards used to be a nightmare. CRED unified everything. One platform, instant payments, and I get rewarded for responsible behavior. Exactly what I needed.',
    coins: '67,800',
    since: '2021',
    avatar: 'VS',
  },
];

const Testimonials = () => {
  const [ref, inView] = useInView();
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const t = testimonials[active];

  return (
    <section className="relative py-32 bg-cred-dark overflow-hidden">
      <div className="absolute inset-0 bg-dots opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>

        {/* Header */}
        <div className="text-center mb-20">
          <div
            className={`inline-flex items-center gap-4 mb-6 transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="h-px w-12 bg-cred-gold" />
            <span className="font-mono text-xs text-cred-gold tracking-[0.3em] uppercase">Member Stories</span>
            <div className="h-px w-12 bg-cred-gold" />
          </div>

          <h2
            className={`section-heading transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <span className="block text-cred-white">Heard from</span>
            <span className="block gold-text">the members</span>
          </h2>
        </div>

        {/* Main testimonial */}
        <div
          className={`max-w-4xl mx-auto transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '400ms' }}
        >
          <div className="relative border border-cred-border bg-cred-black p-8 md:p-12 overflow-hidden">
            {/* Quote mark */}
            <div className="absolute top-6 right-8 font-display text-9xl text-cred-gold/10 leading-none select-none">
              "
            </div>

            {/* Testimonial text */}
            <div key={active} className="relative">
              <p className="text-cred-white/90 text-xl md:text-2xl font-body font-light leading-relaxed mb-8">
                "{t.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-cred-gold flex items-center justify-center">
                  <span className="font-display text-cred-black text-lg">{t.avatar}</span>
                </div>
                <div>
                  <div className="text-cred-white font-semibold">{t.name}</div>
                  <div className="text-cred-muted text-sm">{t.role}</div>
                </div>
                <div className="ml-auto text-right hidden sm:block">
                  <div className="text-cred-gold font-mono text-sm">{t.coins} Coins</div>
                  <div className="text-cred-muted text-xs">Member since {t.since}</div>
                </div>
              </div>
            </div>

            {/* Credit score badge */}
            <div className="absolute top-6 left-6 flex items-center gap-2 glass-card border border-cred-gold/20 px-3 py-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-cred-green" />
              <span className="font-mono text-xs text-cred-gold">Score: {t.score}</span>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="flex items-center justify-center gap-3 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === active
                    ? 'w-8 h-2 bg-cred-gold'
                    : 'w-2 h-2 bg-cred-border hover:bg-cred-muted'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Avatar row */}
        <div
          className={`mt-16 flex items-center justify-center gap-4 flex-wrap transition-all duration-1000 ${inView ? 'opacity-100' : 'opacity-0'}`}
          style={{ transitionDelay: '700ms' }}
        >
          {testimonials.map((t, i) => (
            <button
              key={t.name}
              onClick={() => setActive(i)}
              className={`flex flex-col items-center gap-2 transition-all duration-300 ${
                i === active ? 'opacity-100 scale-110' : 'opacity-40 hover:opacity-70'
              }`}
            >
              <div className={`w-10 h-10 flex items-center justify-center font-display text-sm transition-colors ${
                i === active ? 'bg-cred-gold text-cred-black' : 'bg-cred-border text-cred-muted'
              }`}>
                {t.avatar}
              </div>
              <span className="text-xs text-cred-muted hidden md:block">{t.name.split(' ')[0]}</span>
            </button>
          ))}
          <div className="text-cred-muted text-sm ml-4 border-l border-cred-border pl-4">
            +11.9M more
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
