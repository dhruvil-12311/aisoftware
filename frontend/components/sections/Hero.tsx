'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const WORDS = ['Understand', 'Engage', 'Delight', 'Convert', 'Retain'];

function Typewriter({ words }: { words: string[] }) {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wordIndex];
    const speed = deleting ? 40 : 90;
    const timeout = setTimeout(() => {
      if (!deleting) {
        if (displayed.length < word.length) {
          setDisplayed(word.slice(0, displayed.length + 1));
        } else {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(displayed.slice(0, -1));
        } else {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        }
      }
    }, speed);
    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIndex, words]);

  return (
    <span className="gradient-text">
      {displayed}
      <span className="cursor-blink text-blue-400">|</span>
    </span>
  );
}

function ParticleField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {Array.from({ length: 60 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            background: i % 3 === 0 ? '#4f8fff' : i % 3 === 1 ? '#a855f7' : '#22d3ee',
            opacity: Math.random() * 0.6 + 0.1,
          }}
          animate={{
            y: [0, -40 - Math.random() * 40, 0],
            x: [0, (Math.random() - 0.5) * 30, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

export default function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 15 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 15 });
  const blob2X = useMotionValue(0);
  const blob2Spring = useSpring(blob2X, { stiffness: 40, damping: 15 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX.set((e.clientX / innerWidth - 0.5) * 60);
      mouseY.set((e.clientY / innerHeight - 0.5) * 40);
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [mouseX, mouseY]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden mesh-gradient"
      aria-label="Hero section"
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-pattern opacity-40" aria-hidden />

      {/* Animated blobs */}
      <motion.div
        className="blob-1 absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(79,143,255,0.12) 0%, transparent 70%)',
          filter: 'blur(40px)',
          x: springX,
          y: springY,
        }}
        aria-hidden
      />
      <motion.div
        className="blob-2 absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)',
          filter: 'blur(50px)',
          x: blob2Spring,
        }}
        aria-hidden
      />
      <motion.div
        className="blob-3 absolute top-1/2 right-1/3 w-64 h-64 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
        aria-hidden
      />

      {/* Particles */}
      <ParticleField />

      {/* Radial fade at edges */}
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, #030712 100%)'
      }} aria-hidden />

      {/* Content */}
      <div className="relative z-10 container-max px-6 text-center pt-24">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="inline-flex"
        >
          <div className="badge mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-400 ping-dot inline-block" />
            Introducing NeuralCX 2.0 — The AI Customer OS
            <span className="ml-1 text-blue-400">→</span>
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-tight mb-6"
          style={{ letterSpacing: '-0.03em' }}
        >
          <span className="text-white block">Every Customer</span>
          <span className="text-white block">Interaction.</span>
          <span className="block mt-2">
            <Typewriter words={WORDS} />
          </span>
          <span className="text-white block">Automatically.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'rgba(136,146,164,0.9)' }}
        >
          NeuralCX is the AI-powered Customer Operating System that unifies support, sales, and 
          marketing into a single autonomous platform — predicting needs, personalizing journeys, 
          and delivering 10x customer satisfaction at scale.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <button className="btn-primary flex items-center gap-2 text-base px-8 py-4">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Start Free – No Credit Card
          </button>
          <button className="btn-ghost flex items-center gap-2 text-base px-8 py-4">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Watch Demo
          </button>
        </motion.div>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm"
          style={{ color: 'var(--text-secondary)' }}
        >
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {['bg-blue-500', 'bg-purple-500', 'bg-pink-500', 'bg-cyan-500', 'bg-indigo-500'].map((c, i) => (
                <div key={i} className={`w-8 h-8 rounded-full ${c} border-2 border-gray-900 flex items-center justify-center text-white text-xs font-bold`}>
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span>Trusted by <strong className="text-white">12,400+</strong> companies</span>
          </div>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-1"><strong className="text-white">4.9/5</strong> rating</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span><strong className="text-white">99.9%</strong> uptime SLA</span>
          </div>
        </motion.div>

        {/* Hero image / dashboard preview teaser */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9, ease: 'easeOut' }}
          className="relative mt-20 max-w-5xl mx-auto"
        >
          <div className="absolute -inset-1 rounded-2xl opacity-30" style={{
            background: 'linear-gradient(135deg, #4f8fff, #a855f7)',
            filter: 'blur(20px)',
          }} />
          <div className="relative glass-bright rounded-2xl overflow-hidden border border-white/10">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <div className="flex-1 mx-4">
                <div className="glass rounded-md px-3 py-1 text-xs text-center" style={{ color: 'var(--text-secondary)' }}>
                  app.neuralcx.ai/dashboard
                </div>
              </div>
            </div>
            {/* Dashboard content */}
            <div className="p-6 grid grid-cols-4 gap-4 min-h-[360px]" style={{ background: 'rgba(10,15,30,0.6)' }}>
              {/* Sidebar */}
              <div className="col-span-1 flex flex-col gap-3">
                {['Overview', 'Conversations', 'Insights', 'Segments', 'Campaigns', 'Settings'].map((item, i) => (
                  <div
                    key={item}
                    className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${i === 0 ? 'bg-blue-500/20 border border-blue-500/30 text-blue-300' : 'text-gray-500 hover:text-gray-300'}`}
                  >
                    {item}
                  </div>
                ))}
              </div>
              {/* Main area */}
              <div className="col-span-3 flex flex-col gap-4">
                {/* Stats row */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Active Users', value: '24,891', change: '+12.4%', color: 'blue' },
                    { label: 'CSAT Score', value: '97.2%', change: '+2.1%', color: 'purple' },
                    { label: 'AI Resolutions', value: '89%', change: '+18%', color: 'cyan' },
                  ].map(({ label, value, change, color }) => (
                    <div key={label} className="glass rounded-xl p-3">
                      <div className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{label}</div>
                      <div className={`text-xl font-bold text-${color}-400`}>{value}</div>
                      <div className="text-xs text-green-400">{change}</div>
                    </div>
                  ))}
                </div>
                {/* Chart area */}
                <div className="glass rounded-xl p-4 flex-1 flex flex-col justify-between">
                  <div className="text-xs font-medium mb-4" style={{ color: 'var(--text-secondary)' }}>Customer Engagement Score</div>
                  <div className="flex items-end gap-2 h-24">
                    {[40, 65, 45, 80, 60, 90, 75, 95, 70, 88, 92, 100].map((h, i) => (
                      <motion.div
                        key={i}
                        className="flex-1 rounded-t-sm"
                        style={{ background: `linear-gradient(180deg, ${i === 11 ? '#4f8fff' : 'rgba(79,143,255,0.3)'} 0%, transparent 100%)` }}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 0.8, delay: i * 0.05 }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Bottom gradient fade */}
          <div className="absolute -bottom-1 left-0 right-0 h-32 pointer-events-none" style={{
            background: 'linear-gradient(180deg, transparent 0%, #030712 100%)'
          }} />
        </motion.div>
      </div>
    </section>
  );
}
