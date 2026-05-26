import React, { useState } from 'react';
import useInView from './useInView';

const features = [
  {
    icon: '💳',
    title: 'Credit Card Bills',
    subtitle: 'Pay. Earn. Repeat.',
    description: 'Pay all your credit card bills from a single platform. Zero convenience fees, instant processing, and CRED coins on every payment.',
    tag: 'Core Feature',
    stat: '₹0 Fee',
    highlight: true,
  },
  {
    icon: '🪙',
    title: 'CRED Coins',
    subtitle: 'Your loyalty, rewarded.',
    description: 'Earn coins for every rupee paid. Redeem for exclusive rewards, travel upgrades, dining experiences, and premium products.',
    tag: 'Rewards',
    stat: '10X Coins',
  },
  {
    icon: '📊',
    title: 'Credit Score',
    subtitle: 'Know your number.',
    description: 'Track your CIBIL score for free. Get insights on what\'s impacting your score and personalized tips to improve it.',
    tag: 'Financial Health',
    stat: 'Free Forever',
  },
  {
    icon: '⚡',
    title: 'UPI Payments',
    subtitle: 'Instant. Everywhere.',
    description: 'Send money instantly to anyone with CRED UPI. Set up in seconds, transact in milliseconds, earn rewards automatically.',
    tag: 'Payments',
    stat: '< 3 Seconds',
  },
  {
    icon: '💰',
    title: 'Cashback',
    subtitle: 'Real money. Real fast.',
    description: 'Get direct cashback on select transactions. No points. No conversions. Just cash credited straight to your bank account.',
    tag: 'Savings',
    stat: 'Up to 10%',
  },
  {
    icon: '🎁',
    title: 'CRED Store',
    subtitle: 'Members-only deals.',
    description: 'Access exclusive products, brands, and experiences curated for CRED members. Premium brands at member-only pricing.',
    tag: 'Exclusive',
    stat: '500+ Brands',
  },
];

const FeatureCard = ({ feature, index, inView }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={`feature-card group transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-6">
        <div
          className="w-14 h-14 flex items-center justify-center text-2xl transition-transform duration-300"
          style={{ transform: hovered ? 'scale(1.1) rotate(-5deg)' : 'scale(1) rotate(0)' }}
        >
          {feature.icon}
        </div>
        <span className="font-mono text-xs text-cred-muted tracking-widest border border-cred-border px-2 py-1">
          {feature.tag}
        </span>
      </div>

      {/* Content */}
      <div className="mb-4">
        <h3 className="text-cred-white font-display text-3xl tracking-wide mb-1">
          {feature.title}
        </h3>
        <p className="text-cred-gold/60 text-sm font-mono tracking-wider">
          {feature.subtitle}
        </p>
      </div>

      <p className="text-cred-muted text-sm font-body leading-relaxed mb-6">
        {feature.description}
      </p>

      {/* Stat */}
      <div className="flex items-center justify-between pt-4 border-t border-cred-border">
        <span className="font-display text-2xl gold-text">{feature.stat}</span>
        <div
          className="w-8 h-8 border border-cred-gold/20 flex items-center justify-center transition-all duration-300 group-hover:border-cred-gold/60 group-hover:bg-cred-gold/5"
        >
          <span className="text-cred-gold text-sm">→</span>
        </div>
      </div>

      {/* Hover shimmer line */}
      <div
        className="absolute bottom-0 left-0 h-px bg-gradient-to-r from-transparent via-cred-gold to-transparent transition-all duration-500"
        style={{ width: hovered ? '100%' : '0%' }}
      />
    </div>
  );
};

const Features = () => {
  const [ref, inView] = useInView();

  return (
    <section id="features" className="relative py-32 bg-cred-dark">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div
          ref={ref}
          className={`mb-20 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-px w-12 bg-cred-gold" />
            <span className="font-mono text-xs text-cred-gold tracking-[0.3em] uppercase">What We Offer</span>
          </div>
          <div className="flex flex-col md:flex-row md:items-end gap-8">
            <h2 className="section-heading flex-1">
              <span className="block text-cred-white">Built for</span>
              <span className="block gold-text">power users</span>
            </h2>
            <p className="text-cred-muted max-w-xs text-sm leading-relaxed md:mb-4">
              Every feature designed with premium members in mind. No compromises, no hidden fees.
            </p>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-cred-border">
          {features.map((feature, i) => (
            <div key={feature.title} className="bg-cred-dark">
              <FeatureCard feature={feature} index={i} inView={inView} />
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div
          className={`mt-16 text-center transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          style={{ transitionDelay: '700ms' }}
        >
          <p className="text-cred-muted text-sm mb-6">
            And 50+ more features rolled out every quarter for members.
          </p>
          <button className="neopop-btn text-xs">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
