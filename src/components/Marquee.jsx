import React from 'react';

const items = [
  '✦ CREDIT CARD BILLS',
  '✦ CRED COINS',
  '✦ REWARDS',
  '✦ CREDIT SCORE',
  '✦ UPI PAYMENTS',
  '✦ CASHBACK',
  '✦ EXCLUSIVE OFFERS',
  '✦ MEMBERS ONLY',
  '✦ ZERO FEES',
  '✦ INSTANT PAYMENTS',
];

const Marquee = () => {
  return (
    <div className="relative py-5 overflow-hidden border-y border-cred-border bg-cred-dark">
      <div className="flex">
        <div className="marquee-track flex shrink-0">
          {[...items, ...items].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-6 px-8 text-cred-gold/60 font-mono text-xs tracking-[0.2em] whitespace-nowrap hover:text-cred-gold transition-colors"
            >
              {item}
            </div>
          ))}
        </div>
        <div className="marquee-track flex shrink-0" aria-hidden>
          {[...items, ...items].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-6 px-8 text-cred-gold/60 font-mono text-xs tracking-[0.2em] whitespace-nowrap hover:text-cred-gold transition-colors"
            >
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* Edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-cred-dark to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-cred-dark to-transparent pointer-events-none" />
    </div>
  );
};

export default Marquee;
