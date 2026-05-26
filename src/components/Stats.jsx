import React, { useEffect, useState } from 'react';
import useInView from './useInView';

const useCountUp = (target, duration = 2000, inView = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return count;
};

const StatItem = ({ value, suffix, label, description, inView, delay }) => {
  const count = useCountUp(value, 2000, inView);

  return (
    <div
      className={`text-center p-8 border-r border-cred-border last:border-r-0 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="font-display text-5xl md:text-7xl gold-text mb-2">
        {count.toLocaleString('en-IN')}{suffix}
      </div>
      <div className="text-cred-white font-semibold text-sm uppercase tracking-widest mb-2">{label}</div>
      <div className="text-cred-muted text-xs">{description}</div>
    </div>
  );
};

const stats = [
  { value: 12, suffix: 'M+', label: 'Members', description: 'Across 400+ cities in India' },
  { value: 98, suffix: '%', label: 'Satisfaction', description: 'Based on app store reviews' },
  { value: 5000, suffix: 'Cr+', label: 'Bills Paid', description: 'In monthly credit card bills' },
  { value: 4, suffix: 'B+', label: 'Coins Earned', description: 'And redeemed by members' },
];

const Stats = () => {
  const [ref, inView] = useInView();

  return (
    <section className="relative py-32 bg-cred-dark">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-16" ref={ref}>
          <div
            className={`inline-flex items-center gap-4 mb-6 transition-all duration-700 ${inView ? 'opacity-100' : 'opacity-0'}`}
          >
            <div className="h-px w-12 bg-cred-gold" />
            <span className="font-mono text-xs text-cred-gold tracking-[0.3em] uppercase">By The Numbers</span>
            <div className="h-px w-12 bg-cred-gold" />
          </div>

          <h2
            className={`section-heading transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            style={{ transitionDelay: '200ms' }}
          >
            <span className="block text-cred-white">The scale</span>
            <span className="block gold-text">of trust</span>
          </h2>
        </div>

        {/* Stats grid */}
        <div className="border border-cred-border">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-cred-border">
            {stats.map((stat, i) => (
              <StatItem
                key={stat.label}
                {...stat}
                inView={inView}
                delay={300 + i * 150}
              />
            ))}
          </div>
        </div>

        {/* App ratings */}
        <div
          className={`mt-12 grid md:grid-cols-2 gap-6 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '900ms' }}
        >
          {[
            { store: 'App Store', rating: '4.8', reviews: '250K+ Reviews', icon: '🍎', stars: 5 },
            { store: 'Play Store', rating: '4.7', reviews: '1.2M+ Reviews', icon: '🤖', stars: 5 },
          ].map((app) => (
            <div key={app.store} className="glass-card border border-cred-border p-6 flex items-center gap-6">
              <div className="text-4xl">{app.icon}</div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {[...Array(app.stars)].map((_, i) => (
                    <span key={i} className="text-cred-gold text-sm">★</span>
                  ))}
                  <span className="font-display text-2xl gold-text ml-2">{app.rating}</span>
                </div>
                <div className="text-cred-white text-sm font-semibold">{app.store}</div>
                <div className="text-cred-muted text-xs">{app.reviews}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
