'use client';
import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section id="cta" className="section-padding relative overflow-hidden" aria-label="Call to action">
      <div className="container-max">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative rounded-3xl overflow-hidden"
        >
          {/* Gradient background */}
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, rgba(79,143,255,0.12) 0%, rgba(168,85,247,0.12) 50%, rgba(236,72,153,0.08) 100%)',
          }} />
          <div className="absolute inset-0 grid-pattern opacity-20" />

          {/* Glow orbs */}
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(79,143,255,0.2) 0%, transparent 70%)', filter: 'blur(40px)' }} />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.2) 0%, transparent 70%)', filter: 'blur(40px)' }} />

          {/* Border */}
          <div className="absolute inset-0 rounded-3xl" style={{ border: '1px solid rgba(79,143,255,0.2)' }} />

          <div className="relative z-10 px-8 py-20 text-center">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="badge inline-flex mb-8"
            >
              🚀 Get Started Today
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-black text-white mb-6 leading-tight"
              style={{ letterSpacing: '-0.03em' }}
            >
              The future of customer<br />
              <span className="gradient-text">experience is here.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg max-w-xl mx-auto mb-10"
              style={{ color: 'var(--text-secondary)' }}
            >
              Join 12,400+ companies that are already delivering 10x better customer experiences 
              with NeuralCX. Start free, scale infinitely.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <button className="btn-primary flex items-center justify-center gap-2 text-base px-10 py-4">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Start Free for 14 Days
              </button>
              <button className="btn-ghost flex items-center justify-center gap-2 text-base px-8 py-4">
                Book a Demo Call
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </motion.div>

            {/* Sub-text */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-sm mt-6"
              style={{ color: 'var(--text-muted)' }}
            >
              No credit card · Free migration · Cancel anytime
            </motion.p>

            {/* Floating elements */}
            <div className="absolute top-8 left-8 hidden lg:block">
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="glass rounded-xl px-4 py-2.5 text-xs font-medium text-green-400"
                style={{ border: '1px solid rgba(52,211,153,0.2)', background: 'rgba(52,211,153,0.05)' }}
              >
                ✓ Live in 2 hours
              </motion.div>
            </div>
            <div className="absolute top-8 right-8 hidden lg:block">
              <motion.div
                animate={{ y: [0, -6, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="glass rounded-xl px-4 py-2.5 text-xs font-medium text-blue-400"
                style={{ border: '1px solid rgba(79,143,255,0.2)', background: 'rgba(79,143,255,0.05)' }}
              >
                🤖 89% AI resolution
              </motion.div>
            </div>
            <div className="absolute bottom-8 left-12 hidden lg:block">
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="glass rounded-xl px-4 py-2.5 text-xs font-medium text-purple-400"
                style={{ border: '1px solid rgba(168,85,247,0.2)', background: 'rgba(168,85,247,0.05)' }}
              >
                💫 SOC 2 Compliant
              </motion.div>
            </div>
            <div className="absolute bottom-8 right-12 hidden lg:block">
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="glass rounded-xl px-4 py-2.5 text-xs font-medium text-cyan-400"
                style={{ border: '1px solid rgba(34,211,238,0.2)', background: 'rgba(34,211,238,0.05)' }}
              >
                📈 340% avg ROI
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
