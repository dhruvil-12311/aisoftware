'use client';
import { motion } from 'framer-motion';

const TESTIMONIALS = [
  {
    quote: "NeuralCX completely transformed our support operation. We went from 6-hour average response times to under 2 seconds, and our CSAT jumped from 74% to 97%. It's not just a tool — it's a competitive advantage.",
    name: 'Sarah Chen',
    role: 'VP of Customer Success',
    company: 'Prismatic Cloud',
    avatar: 'SC',
    color: '#4f8fff',
    metric: '97% CSAT',
  },
  {
    quote: "We replaced 3 separate platforms with NeuralCX and saved $2.4M annually. The AI agents handle 91% of our queries now. Our team focuses on strategic work instead of repetitive tickets.",
    name: 'Marcus Johnson',
    role: 'Chief Operations Officer',
    company: 'FinFlow Technologies',
    avatar: 'MJ',
    color: '#a855f7',
    metric: '$2.4M saved',
  },
  {
    quote: "The predictive churn detection alone has saved us 340+ enterprise accounts this year. NeuralCX identified at-risk customers 30 days before they would have canceled. ROI is insane.",
    name: 'Priya Sharma',
    role: 'Head of Customer Experience',
    company: 'ScaleBase AI',
    avatar: 'PS',
    color: '#22d3ee',
    metric: '340 accounts saved',
  },
  {
    quote: "Setup was shockingly fast — we were live in 3 hours. The integrations are seamless and the AI understood our product domain within the first week. Our support team loves it.",
    name: 'James Rodriguez',
    role: 'Director of Support',
    company: 'Orbit Commerce',
    avatar: 'JR',
    color: '#ec4899',
    metric: '3hr setup time',
  },
  {
    quote: "NeuralCX's revenue intelligence feature helped our support team identify $1.2M in upsell opportunities in Q1. What used to be a cost center is now generating real revenue.",
    name: 'Emma Williams',
    role: 'CEO & Co-Founder',
    company: 'DataStack.io',
    avatar: 'EW',
    color: '#f59e0b',
    metric: '$1.2M upsells',
  },
  {
    quote: "Enterprise security and compliance were our main concerns. NeuralCX is SOC 2, HIPAA, and GDPR compliant out of the box. No compromises on data privacy whatsoever.",
    name: 'Dr. Michael Park',
    role: 'Chief Information Officer',
    company: 'MedConnect Health',
    avatar: 'MP',
    color: '#34d399',
    metric: 'Full compliance',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden" aria-label="Customer testimonials">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-15" />
      <div className="absolute top-0 left-0 right-0 h-px neon-line" />

      <div className="container-max relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="badge inline-flex mb-6"
          >
            💬 Customer Stories
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-5" style={{ letterSpacing: '-0.03em' }}
          >
            Loved by customer success<br />
            <span className="gradient-text">teams worldwide</span>
          </motion.h2>
        </div>

        {/* Testimonials masonry */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <motion.article
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="testimonial-card glass rounded-2xl p-6 flex flex-col gap-5 cursor-default transition-all"
              style={{ border: `1px solid ${t.color}15`, boxShadow: `0 0 30px ${t.color}06` }}
              data-hover
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <svg key={j} className="w-4 h-4" fill="#f59e0b" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-sm leading-relaxed flex-1" style={{ color: 'rgba(240,244,255,0.8)' }}>
                "{t.quote}"
              </blockquote>

              {/* Metric badge */}
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold self-start"
                style={{ background: `${t.color}15`, color: t.color, border: `1px solid ${t.color}30` }}
              >
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: t.color }} />
                {t.metric}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3 pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}88)` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{t.name}</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{t.role} · {t.company}</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Social proof ticker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 glass rounded-full"
            style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
            <div className="flex">
              {[...Array(5)].map((_, j) => (
                <svg key={j} className="w-4 h-4" fill="#f59e0b" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-white font-medium">4.9/5 on G2 · Product Hunt #1 · Capterra Top Rated</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
