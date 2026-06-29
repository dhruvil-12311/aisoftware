'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const FEATURES = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <circle cx="20" cy="20" r="16" stroke="url(#g1)" strokeWidth="1.5" />
        <path d="M14 20l4 4 8-8" stroke="#4f8fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4f8fff" /><stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Autonomous AI Agents',
    description: 'Deploy self-learning AI agents that resolve 89% of customer queries instantly, without human intervention. Train once, scale infinitely.',
    tag: 'Core AI',
    gradient: 'from-blue-500/10 to-purple-500/10',
    border: 'border-blue-500/20',
    glow: 'rgba(79,143,255,0.1)',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <rect x="8" y="8" width="10" height="10" rx="2" stroke="#a855f7" strokeWidth="1.5" />
        <rect x="22" y="8" width="10" height="10" rx="2" stroke="#a855f7" strokeWidth="1.5" />
        <rect x="8" y="22" width="10" height="10" rx="2" stroke="#a855f7" strokeWidth="1.5" />
        <rect x="22" y="22" width="10" height="10" rx="2" stroke="#4f8fff" strokeWidth="1.5" />
        <path d="M18 13h4M13 18v4M27 18v4M22 27h-4" stroke="#ec4899" strokeWidth="1" />
      </svg>
    ),
    title: 'Omnichannel Orchestration',
    description: 'Unify every customer touchpoint — email, chat, SMS, voice, social — into a single intelligent conversation thread with full context.',
    tag: 'Platform',
    gradient: 'from-purple-500/10 to-pink-500/10',
    border: 'border-purple-500/20',
    glow: 'rgba(168,85,247,0.1)',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M20 8v6M20 26v6M8 20h6M26 20h6" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="20" r="6" stroke="url(#g2)" strokeWidth="1.5" />
        <circle cx="20" cy="20" r="2" fill="#22d3ee" />
        <defs>
          <linearGradient id="g2" x1="14" y1="14" x2="26" y2="26" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22d3ee" /><stop offset="1" stopColor="#4f8fff" />
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Predictive Intelligence',
    description: 'Anticipate churn before it happens. NeuralCX analyzes behavioral patterns to predict and prevent customer issues 30 days ahead.',
    tag: 'AI Insights',
    gradient: 'from-cyan-500/10 to-blue-500/10',
    border: 'border-cyan-500/20',
    glow: 'rgba(34,211,238,0.1)',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M12 28l4-8 4 4 4-12 4 8" stroke="#ec4899" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="8" y="8" width="24" height="24" rx="4" stroke="url(#g3)" strokeWidth="1.5" />
        <defs>
          <linearGradient id="g3" x1="8" y1="8" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ec4899" /><stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Revenue Intelligence',
    description: 'Transform every support interaction into a revenue opportunity. AI-powered upsell recommendations increase ACV by up to 34%.',
    tag: 'Revenue',
    gradient: 'from-pink-500/10 to-purple-500/10',
    border: 'border-pink-500/20',
    glow: 'rgba(236,72,153,0.1)',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <path d="M8 32l8-8 4 4 8-12 4 4" stroke="#4f8fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="30" cy="12" r="4" stroke="#a855f7" strokeWidth="1.5" />
        <path d="M10 10h12" stroke="url(#g4)" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10 15h8" stroke="url(#g4)" strokeWidth="1.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="g4" x1="10" y1="12" x2="30" y2="12" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4f8fff" /><stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Real-time Analytics',
    description: 'Millisecond-latency dashboards with 200+ pre-built metrics. Track CSAT, FCR, AHT, and custom KPIs with AI-generated insights.',
    tag: 'Analytics',
    gradient: 'from-blue-500/10 to-cyan-500/10',
    border: 'border-blue-500/20',
    glow: 'rgba(79,143,255,0.1)',
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" className="w-8 h-8">
        <rect x="8" y="14" width="24" height="18" rx="3" stroke="url(#g5)" strokeWidth="1.5" />
        <path d="M14 14v-2a6 6 0 1112 0v2" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="20" cy="23" r="2.5" fill="#22d3ee" />
        <path d="M20 25.5v2.5" stroke="#22d3ee" strokeWidth="1.5" strokeLinecap="round" />
        <defs>
          <linearGradient id="g5" x1="8" y1="14" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#22d3ee" /><stop offset="1" stopColor="#a855f7" />
          </linearGradient>
        </defs>
      </svg>
    ),
    title: 'Enterprise Security',
    description: 'SOC 2 Type II, GDPR, HIPAA compliant. End-to-end encryption, role-based access, SSO, and full audit trails as standard.',
    tag: 'Security',
    gradient: 'from-purple-500/10 to-cyan-500/10',
    border: 'border-purple-500/20',
    glow: 'rgba(168,85,247,0.1)',
  },
];

function FeatureCard({ feature, index }: { feature: typeof FEATURES[0], index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-10%' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`feature-card relative p-6 rounded-2xl glass bg-gradient-to-br ${feature.gradient} ${feature.border} border cursor-default`}
      style={{ boxShadow: `0 0 40px ${feature.glow}` }}
      data-hover
    >
      {/* Shimmer overlay */}
      <div className="absolute inset-0 rounded-2xl shimmer pointer-events-none opacity-50" />

      {/* Icon */}
      <div className="w-14 h-14 rounded-xl glass flex items-center justify-center mb-5 border border-white/5">
        {feature.icon}
      </div>

      {/* Tag */}
      <div className="badge text-xs mb-3" style={{ fontSize: '11px' }}>{feature.tag}</div>

      {/* Title */}
      <h3 className="text-lg font-bold text-white mb-3 leading-tight">{feature.title}</h3>

      {/* Description */}
      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{feature.description}</p>

      {/* Arrow */}
      <div className="mt-5 flex items-center gap-1 text-sm font-medium" style={{ color: '#4f8fff' }}>
        Learn more
        <motion.span
          animate={{ x: [0, 4, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          →
        </motion.span>
      </div>
    </motion.article>
  );
}

export default function Features() {
  return (
    <section id="features" className="section-padding relative" aria-label="Features">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="badge inline-flex mb-6"
          >
            ✦ Platform Capabilities
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-tight"
            style={{ letterSpacing: '-0.03em' }}
          >
            Everything you need to<br />
            <span className="gradient-text">own customer experience</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg max-w-2xl mx-auto"
            style={{ color: 'var(--text-secondary)' }}
          >
            NeuralCX brings together AI, automation, and analytics into one unified platform 
            that scales with your business and adapts to every customer's unique needs.
          </motion.p>
        </div>

        {/* Grid */}
        <div className="features-grid">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
