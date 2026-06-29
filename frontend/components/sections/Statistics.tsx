'use client';
import { motion, useInView, useMotionValue, useSpring, animate } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function CountUp({ end, suffix = '', prefix = '' }: { end: number; suffix?: string; prefix?: string }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, end, {
      duration: 2.5,
      ease: 'easeOut',
      onUpdate: (v) => setVal(Math.round(v * 10) / 10),
    });
    return controls.stop;
  }, [isInView, end]);

  return (
    <span ref={ref}>
      {prefix}{typeof end === 'number' && !Number.isInteger(end) ? val.toFixed(1) : Math.round(val)}{suffix}
    </span>
  );
}

const STATS = [
  {
    value: 89,
    suffix: '%',
    label: 'Queries Resolved by AI',
    description: 'Without any human intervention',
    color: '#4f8fff',
    icon: '🤖',
  },
  {
    value: 97.2,
    suffix: '%',
    label: 'Average CSAT Score',
    description: 'Up from industry avg of 78%',
    color: '#a855f7',
    icon: '⭐',
  },
  {
    value: 340,
    suffix: '%',
    label: 'ROI in First Year',
    description: 'Measured across 12,400+ customers',
    color: '#22d3ee',
    icon: '📈',
  },
  {
    value: 2.1,
    suffix: 's',
    label: 'Average Response Time',
    description: 'Down from 6+ hour industry standard',
    color: '#ec4899',
    icon: '⚡',
  },
  {
    value: 12400,
    suffix: '+',
    label: 'Companies Trust NeuralCX',
    description: 'From startups to Fortune 500',
    color: '#f59e0b',
    icon: '🌍',
  },
  {
    value: 99.9,
    suffix: '%',
    label: 'Uptime Guaranteed',
    description: 'Enterprise SLA with financial backing',
    color: '#34d399',
    icon: '🛡',
  },
];

export default function Statistics() {
  return (
    <section id="statistics" className="section-padding relative overflow-hidden" aria-label="Platform statistics">
      {/* Gradient bg */}
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse 100% 60% at 50% 50%, rgba(79,143,255,0.04) 0%, transparent 70%)' }} />

      <div className="container-max relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="badge inline-flex mb-6"
          >
            📊 By the Numbers
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-5" style={{ letterSpacing: '-0.03em' }}
          >
            Numbers that prove<br />
            <span className="gradient-text">the NeuralCX difference</span>
          </motion.h2>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.02 }}
              className="glass rounded-2xl p-8 cursor-default group transition-all"
              style={{ border: `1px solid ${stat.color}20`, boxShadow: `0 0 40px ${stat.color}06` }}
              data-hover
            >
              <div className="text-4xl mb-4">{stat.icon}</div>
              <div
                className="stat-number mb-2"
                style={{
                  background: `linear-gradient(135deg, ${stat.color}, white)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  fontFeatureSettings: '"tnum"',
                }}
              >
                <CountUp end={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-lg font-semibold text-white mb-1">{stat.label}</div>
              <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{stat.description}</div>

              {/* Progress bar */}
              <div className="mt-4 h-1 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: `linear-gradient(90deg, ${stat.color}, ${stat.color}88)` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${Math.min((stat.value / (stat.suffix === '%' ? 100 : stat.value)) * 100, 100)}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 2, delay: i * 0.1 + 0.5, ease: 'easeOut' }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 p-8 rounded-2xl text-center"
          style={{ background: 'linear-gradient(135deg, rgba(79,143,255,0.08), rgba(168,85,247,0.08))', border: '1px solid rgba(79,143,255,0.15)' }}
        >
          <div className="text-2xl font-bold text-white mb-2">
            Join 12,400+ companies delivering exceptional CX with AI
          </div>
          <div className="text-sm mb-6" style={{ color: 'var(--text-secondary)' }}>
            Average customer saves 67% on support costs in the first 90 days
          </div>
          <button className="btn-primary">
            Calculate Your ROI →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
