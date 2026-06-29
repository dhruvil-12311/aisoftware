'use client';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const STEPS = [
  {
    number: '01',
    title: 'Customer Reaches Out',
    description: 'Via any channel — chat, email, WhatsApp, voice, or social. NeuralCX unifies all touchpoints instantly.',
    icon: '💬',
    color: '#4f8fff',
  },
  {
    number: '02',
    title: 'AI Understands Intent',
    description: 'Our NLP engine processes the query in <200ms, identifies sentiment, urgency, and optimal resolution path.',
    icon: '🧠',
    color: '#a855f7',
  },
  {
    number: '03',
    title: 'Autonomous Resolution',
    description: 'AI agents handle 89% of queries instantly using your knowledge base, past interactions, and live data.',
    icon: '⚡',
    color: '#22d3ee',
  },
  {
    number: '04',
    title: 'Smart Escalation',
    description: 'Complex cases are routed to the right human agent with full context, suggested responses, and priority scoring.',
    icon: '🎯',
    color: '#ec4899',
  },
  {
    number: '05',
    title: 'Learning & Optimization',
    description: 'Every interaction trains the model. NeuralCX gets smarter with your data, continuously improving outcomes.',
    icon: '📈',
    color: '#f59e0b',
  },
];

export default function Workflow() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-5%' });

  return (
    <section id="workflow" className="section-padding relative overflow-hidden" aria-label="How it works workflow">
      <div className="absolute inset-0 grid-pattern opacity-20" />

      {/* Glow blobs */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,143,255,0.06) 0%, transparent 70%)', transform: 'translate(-50%, -50%)' }} />
      <div className="absolute top-1/2 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.06) 0%, transparent 70%)', transform: 'translate(50%, -50%)' }} />

      <div className="container-max relative" ref={ref}>
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="badge inline-flex mb-6"
          >
            🔄 How It Works
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-5" style={{ letterSpacing: '-0.03em' }}
          >
            From first contact to<br />
            <span className="gradient-text">resolution in seconds</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px pointer-events-none hidden lg:block"
            style={{ background: 'linear-gradient(180deg, transparent 0%, rgba(79,143,255,0.3) 20%, rgba(168,85,247,0.3) 80%, transparent 100%)' }} />

          <div className="flex flex-col gap-12">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.15, ease: 'easeOut' }}
                className={`relative flex items-center gap-8 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
              >
                {/* Card */}
                <div className="flex-1 lg:max-w-[45%]">
                  <div
                    className="glass-bright rounded-2xl p-6 cursor-default transition-all duration-300 hover:shadow-2xl"
                    style={{ border: `1px solid ${step.color}30`, boxShadow: `0 0 30px ${step.color}08` }}
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                        style={{ background: `${step.color}15`, border: `1px solid ${step.color}30` }}
                      >
                        {step.icon}
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-widest mb-1" style={{ color: step.color }}>
                          Step {step.number}
                        </div>
                        <h3 className="text-lg font-bold text-white leading-tight">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {step.description}
                    </p>
                    {/* Waveform decoration */}
                    <div className="flex items-center gap-1 mt-4">
                      {[...Array(8)].map((_, j) => (
                        <motion.div
                          key={j}
                          className="w-1 rounded-full"
                          style={{ background: step.color, opacity: 0.6 }}
                          animate={{ height: [`${8 + Math.random() * 16}px`, `${8 + Math.random() * 24}px`, `${8 + Math.random() * 16}px`] }}
                          transition={{ duration: 0.8 + Math.random() * 0.5, repeat: Infinity, ease: 'easeInOut', delay: j * 0.1 }}
                        />
                      ))}
                      <span className="text-xs ml-2 font-medium" style={{ color: step.color }}>Processing...</span>
                    </div>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden lg:flex flex-col items-center justify-center w-16 flex-shrink-0">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: i * 0.15 + 0.3 }}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-black z-10"
                    style={{
                      background: `linear-gradient(135deg, ${step.color}, ${step.color}88)`,
                      boxShadow: `0 0 20px ${step.color}40`,
                      color: 'white',
                    }}
                  >
                    {step.number}
                  </motion.div>
                  {/* Pulse ring */}
                  <div
                    className="absolute w-12 h-12 rounded-full"
                    style={{
                      background: `${step.color}20`,
                      animation: 'pulseRing 2s ease-out infinite',
                      animationDelay: `${i * 0.4}s`,
                    }}
                  />
                </div>

                {/* Spacer */}
                <div className="flex-1 lg:max-w-[45%] hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }} className="text-center mt-16"
        >
          <p className="text-base mb-6" style={{ color: 'var(--text-secondary)' }}>
            Average setup time: <strong className="text-white">2 hours</strong> · No engineering required
          </p>
          <button className="btn-primary">
            Start Your Free Trial →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
