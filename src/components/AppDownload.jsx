import React from 'react';
import useInView from './useInView';

const AppDownload = () => {
  const [ref, inView] = useInView();

  return (
    <section className="relative py-32 bg-cred-black overflow-hidden clip-diagonal">
      {/* Gold glow background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full"
          style={{
            background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(200,169,110,0.12) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}
          <div>
            <div
              className={`flex items-center gap-4 mb-8 transition-all duration-700 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
            >
              <div className="h-px w-12 bg-cred-gold" />
              <span className="font-mono text-xs text-cred-gold tracking-[0.3em] uppercase">Get The App</span>
            </div>

            <h2
              className={`section-heading mb-8 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
              style={{ transitionDelay: '200ms' }}
            >
              <span className="block text-cred-white">Premium in</span>
              <span className="block gold-text">your pocket</span>
            </h2>

            <p
              className={`text-cred-muted text-lg leading-relaxed mb-10 max-w-md transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '400ms' }}
            >
              Download the CRED app and experience a seamless, beautiful interface 
              designed to make financial management feel like a luxury.
            </p>

            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              style={{ transitionDelay: '600ms' }}
            >
              {[
                {
                  icon: '🍎',
                  title: 'App Store',
                  subtitle: 'Download on the',
                  badge: '4.8 ★',
                },
                {
                  icon: '🤖',
                  title: 'Google Play',
                  subtitle: 'Get it on',
                  badge: '4.7 ★',
                },
              ].map((store) => (
                <button
                  key={store.title}
                  className="flex items-center gap-4 border border-cred-border px-6 py-4 hover:border-cred-gold/40 hover:bg-cred-gold/5 transition-all duration-300 group"
                >
                  <div className="text-3xl">{store.icon}</div>
                  <div className="text-left">
                    <div className="text-cred-muted text-xs tracking-widest uppercase">{store.subtitle}</div>
                    <div className="text-cred-white font-semibold">{store.title}</div>
                    <div className="text-cred-gold text-xs font-mono mt-0.5">{store.badge}</div>
                  </div>
                  <div className="ml-auto text-cred-gold/40 group-hover:text-cred-gold/70 transition-colors text-lg">→</div>
                </button>
              ))}
            </div>

            {/* Features list */}
            <div
              className={`mt-10 flex flex-wrap gap-4 transition-all duration-1000 ${inView ? 'opacity-100' : 'opacity-0'}`}
              style={{ transitionDelay: '800ms' }}
            >
              {['Free to download', 'No hidden fees', 'Instant setup', 'iOS & Android'].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-cred-green/20 flex items-center justify-center">
                    <span className="text-cred-green text-xs">✓</span>
                  </div>
                  <span className="text-cred-muted text-xs tracking-wide">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right – Phone mockup */}
          <div
            className={`flex justify-center relative transition-all duration-1200 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}`}
            style={{ transitionDelay: '300ms' }}
          >
            <div className="relative animate-float">
              {/* Phone frame */}
              <div
                className="relative w-64 rounded-[48px] overflow-hidden border-2 border-cred-gold/20"
                style={{
                  height: '520px',
                  background: 'linear-gradient(145deg, #1a1208 0%, #0d0d0d 100%)',
                  boxShadow: '0 60px 100px rgba(0,0,0,0.7), 0 0 0 1px rgba(200,169,110,0.1), inset 0 0 60px rgba(200,169,110,0.05)',
                }}
              >
                {/* Notch */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 rounded-full bg-cred-black z-10" />

                {/* Screen content */}
                <div className="pt-14 pb-8 px-6 h-full flex flex-col gap-4">
                  {/* App header */}
                  <div className="flex items-center justify-between">
                    <div className="font-display text-xl gold-text tracking-widest">CRED</div>
                    <div className="w-6 h-6 rounded-full bg-cred-gold/20 flex items-center justify-center">
                      <span className="text-cred-gold text-xs">👤</span>
                    </div>
                  </div>

                  {/* Score card */}
                  <div className="rounded-2xl p-4 border border-cred-gold/20"
                    style={{ background: 'linear-gradient(135deg, rgba(200,169,110,0.1) 0%, rgba(200,169,110,0.03) 100%)' }}>
                    <div className="text-cred-muted text-xs mb-1">Credit Score</div>
                    <div className="font-display text-4xl gold-text">812</div>
                    <div className="text-cred-green text-xs mt-1">↑ Excellent</div>
                  </div>

                  {/* Quick actions */}
                  <div className="grid grid-cols-3 gap-3">
                    {['Pay Bill', 'Rewards', 'UPI'].map((action) => (
                      <div key={action} className="aspect-square border border-cred-border flex flex-col items-center justify-center rounded-xl bg-cred-dark gap-1">
                        <span className="text-lg">
                          {action === 'Pay Bill' ? '💳' : action === 'Rewards' ? '🎁' : '⚡'}
                        </span>
                        <span className="text-cred-muted text-xs">{action}</span>
                      </div>
                    ))}
                  </div>

                  {/* Transaction list */}
                  <div className="flex-1 space-y-3">
                    <div className="text-cred-muted text-xs uppercase tracking-widest mb-2">Recent</div>
                    {[
                      { name: 'HDFC Card', amount: '-₹8,240', coins: '+824 🪙', color: 'text-red-400' },
                      { name: 'Axis Reward', amount: '+₹500', coins: 'Cashback', color: 'text-green-400' },
                      { name: 'SBI Card', amount: '-₹3,150', coins: '+315 🪙', color: 'text-red-400' },
                    ].map((tx) => (
                      <div key={tx.name} className="flex items-center justify-between py-2 border-b border-cred-border/50">
                        <div>
                          <div className="text-cred-white text-xs font-medium">{tx.name}</div>
                          <div className="text-cred-gold/60 text-xs">{tx.coins}</div>
                        </div>
                        <div className={`text-xs font-mono font-semibold ${tx.color}`}>{tx.amount}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Phone glow */}
              <div className="absolute inset-0 rounded-[48px] bg-cred-gold/10 blur-3xl scale-105 -z-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
