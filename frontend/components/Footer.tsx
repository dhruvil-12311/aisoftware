'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

const FOOTER_LINKS = {
  Product: ['Features', 'Integrations', 'Pricing', 'Changelog', 'Roadmap', 'Status Page'],
  Solutions: ['Customer Support', 'Sales Engagement', 'Marketing Automation', 'Enterprise', 'Startups', 'Agencies'],
  Resources: ['Documentation', 'API Reference', 'Blog', 'Case Studies', 'Webinars', 'Community'],
  Company: ['About', 'Careers', 'Press', 'Partners', 'Contact', 'Legal'],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden" aria-label="Site footer">
      <div className="neon-line mb-0" />
      <div className="relative" style={{ background: '#020510' }}>
        {/* Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(79,143,255,0.06) 0%, transparent 70%)' }} />

        {/* Main footer content */}
        <div className="container-max px-6 pt-16 pb-8">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-16">
            {/* Brand */}
            <div className="col-span-2">
              <Link href="/" className="flex items-center gap-3 mb-4 group" aria-label="NeuralCX">
                <div className="relative w-9 h-9">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 opacity-20" />
                  <div className="absolute inset-0 rounded-xl border border-blue-500/30" />
                  <svg viewBox="0 0 36 36" className="relative w-full h-full p-2" fill="none">
                    <circle cx="18" cy="18" r="8" stroke="#4f8fff" strokeWidth="2" />
                    <path d="M18 10 L18 4" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M18 32 L18 26" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M10 18 L4 18" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M32 18 L26 18" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
                    <circle cx="18" cy="18" r="3" fill="#4f8fff" />
                  </svg>
                </div>
                <span className="text-white font-bold text-lg tracking-tight">
                  Neural<span className="gradient-text">CX</span>
                </span>
              </Link>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'var(--text-muted)' }}>
                The AI-powered Customer Operating System that transforms how businesses understand, engage, and retain every customer.
              </p>
              <div className="flex gap-3">
                {['twitter', 'linkedin', 'github', 'discord'].map((social) => (
                  <a
                    key={social}
                    href="#"
                    className="w-9 h-9 rounded-lg glass flex items-center justify-center text-gray-500 hover:text-blue-400 hover:border-blue-500/30 transition-all"
                    style={{ border: '1px solid rgba(255,255,255,0.06)' }}
                    aria-label={social}
                  >
                    <span className="text-xs uppercase">{social[0]}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {Object.entries(FOOTER_LINKS).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: 'var(--text-muted)' }}>
                  {category}
                </h3>
                <ul className="flex flex-col gap-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm hover:text-white transition-colors smooth-underline"
                        style={{ color: 'rgba(136,146,164,0.7)' }}
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="glass rounded-2xl p-6 mb-12" style={{ border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-white mb-1">Stay ahead of the curve</div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>AI insights, product updates, and CX trends. No spam, ever.</div>
              </div>
              <div className="flex gap-2 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 md:w-56 px-4 py-2.5 rounded-xl text-sm text-white outline-none"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                  aria-label="Email address for newsletter"
                />
                <button className="btn-primary text-sm py-2.5 px-5">Subscribe</button>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-6"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              © 2026 NeuralCX Inc. All rights reserved. Built with ♥ by the world's best AI team.
            </div>
            <div className="flex gap-6 text-xs" style={{ color: 'var(--text-muted)' }}>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'].map((item) => (
                <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
