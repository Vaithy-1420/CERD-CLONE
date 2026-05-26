import React from 'react';
import { FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from 'react-icons/fa';

const footerLinks = {
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Contact', href: '#' },
  ],
  Products: [
    { label: 'CRED Pay', href: '#' },
    { label: 'CRED Coins', href: '#' },
    { label: 'CRED Score', href: '#' },
    { label: 'CRED Store', href: '#' },
    { label: 'CRED Travel', href: '#' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' },
    { label: 'Cookie Policy', href: '#' },
    { label: 'Disclaimers', href: '#' },
    { label: 'Grievance Policy', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'FAQs', href: '#' },
    { label: 'Report Issue', href: '#' },
    { label: 'Community', href: '#' },
    { label: 'Status', href: '#' },
  ],
};

const socials = [
  { Icon: FaTwitter, href: '#', label: 'Twitter' },
  { Icon: FaLinkedin, href: '#', label: 'LinkedIn' },
  { Icon: FaInstagram, href: '#', label: 'Instagram' },
  { Icon: FaYoutube, href: '#', label: 'YouTube' },
];

const Footer = () => {
  return (
    <footer className="bg-cred-dark border-t border-cred-border">
      {/* Top CTA strip */}
      <div className="border-b border-cred-border">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="font-display text-4xl text-cred-white mb-2">Ready to join the club?</h3>
            <p className="text-cred-muted text-sm">Exclusively for creditworthy Indians. Check your eligibility.</p>
          </div>
          <div className="flex gap-4 shrink-0">
            <button className="neopop-btn text-xs">Get Started</button>
            <button className="neopop-btn-dark text-xs">Learn More</button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="font-display text-4xl gold-text tracking-widest mb-4">CRED</div>
            <p className="text-cred-muted text-sm leading-relaxed mb-6 max-w-xs">
              India's most rewarding payments platform. Built for those who deserve better.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 border border-cred-border flex items-center justify-center text-cred-muted hover:text-cred-gold hover:border-cred-gold/40 transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-mono text-xs text-cred-gold tracking-[0.2em] uppercase mb-6">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-cred-muted hover:text-cred-white text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-cred-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cred-muted text-xs">
            © 2024 Dreamplug Technologies Pvt. Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-cred-muted text-xs">🇮🇳 Made with pride in India</span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cred-green animate-pulse" />
              <span className="text-cred-muted text-xs font-mono">All systems operational</span>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-6 p-4 border border-cred-border bg-cred-black">
          <p className="text-cred-muted text-xs leading-relaxed">
            <span className="text-cred-gold/60 font-semibold">Disclaimer: </span>
            CRED is not a bank and does not accept deposits. CRED is a technology platform and is not regulated as a financial institution. 
            CRED Pay is powered by licensed payment aggregators. Credit Score is powered by CIBIL/Experian. 
            All trademarks belong to their respective owners.
          </p>
        </div>

        {/* Regulatory badges */}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {['RBI Registered', 'PCI DSS Compliant', 'ISO 27001', 'NPCI Certified'].map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-2 border border-cred-border px-3 py-1.5"
            >
              <span className="text-cred-green text-xs">✓</span>
              <span className="text-cred-muted text-xs font-mono tracking-wider">{badge}</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
