'use client';
import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Link from 'next/link';

const LINKS = ['Features', 'Solutions', 'Integrations', 'Pricing', 'Blog'];

export default function Navbar() {
  const { scrollY } = useScroll();
  const scrolled = useSpring(scrollY, { stiffness: 300, damping: 30 });
  const bgOpacity = useTransform(scrolled, [0, 80], [0, 1]);
  const borderOpacity = useTransform(scrolled, [0, 80], [0, 0.1]);

  return (
    <motion.header
      style={{}}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <motion.div
        style={{ opacity: bgOpacity }}
        className="absolute inset-0 backdrop-blur-xl"
        aria-hidden
      >
        <div className="absolute inset-0" style={{ background: 'rgba(3,7,18,0.85)' }} />
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />
      </motion.div>

      <nav className="relative container-max px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group" aria-label="NeuralCX Home">
          <div className="relative w-9 h-9">
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="absolute inset-0 rounded-xl border border-blue-500/30 group-hover:border-blue-500/60 transition-colors" />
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

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="nav-link">
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <Link href="/login" className="hidden sm:block nav-link text-sm">
            Sign in
          </Link>
          <Link href="/signup">
            <button className="btn-primary text-sm py-2.5 px-5">
              Get Started Free
            </button>
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
