'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const FAQS = [
  {
    q: 'How long does it take to set up NeuralCX?',
    a: 'Most customers are fully live within 2-4 hours. Our onboarding wizard connects your existing tools, imports your knowledge base, and trains the AI on your data automatically. No engineering required.',
  },
  {
    q: 'How does the AI learn about my product and company?',
    a: 'NeuralCX ingests your documentation, FAQs, past ticket history, and product data automatically. Within 7 days, the AI achieves 90%+ accuracy for your specific use case. You can also manually review and improve AI responses through our training interface.',
  },
  {
    q: 'What happens when the AI can\'t resolve a query?',
    a: 'Complex queries are intelligently escalated to the right human agent with full conversation context, AI-suggested responses, customer history, and a priority score. The handoff is seamless — customers never have to repeat themselves.',
  },
  {
    q: 'Is my customer data secure?',
    a: 'Absolutely. NeuralCX is SOC 2 Type II, GDPR, HIPAA, and CCPA compliant. All data is encrypted at rest and in transit (AES-256). We offer data residency in US, EU, and APAC regions, SSO, RBAC, and full audit trails.',
  },
  {
    q: 'Can I train the AI on my specific tone and policies?',
    a: 'Yes. You can customize the AI\'s personality, response style, escalation rules, and policies through our no-code configuration panel. Enterprise plans include custom fine-tuning with your historical data.',
  },
  {
    q: 'What channels does NeuralCX support?',
    a: 'We support live chat, email, SMS, WhatsApp, Instagram DM, Twitter/X, Facebook Messenger, voice (via Twilio), and any custom channel via our webhook API. All conversations are unified in one inbox.',
  },
  {
    q: 'How is NeuralCX priced and are there hidden fees?',
    a: 'NeuralCX is priced transparently per plan. There are no per-seat fees on Growth+ plans, no overage surprises, and no setup fees. Data migration and onboarding are always free. Enterprise contracts are fully customizable.',
  },
  {
    q: 'Do you offer a free trial?',
    a: 'Yes! All plans include a 14-day free trial with full access to every feature — no credit card required. We also offer a free sandbox environment for enterprise evaluations.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding relative" aria-label="Frequently asked questions">
      <div className="container-max">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="badge inline-flex mb-6"
          >
            ❓ FAQ
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-5" style={{ letterSpacing: '-0.03em' }}
          >
            Everything you need<br />
            <span className="gradient-text">to know</span>
          </motion.h2>
        </div>

        {/* FAQ list */}
        <div className="max-w-2xl mx-auto flex flex-col gap-3">
          {FAQS.map((faq, i) => (
            <motion.div
              key={faq.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="glass rounded-xl overflow-hidden"
              style={{ border: open === i ? '1px solid rgba(79,143,255,0.3)' : '1px solid rgba(255,255,255,0.06)' }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left transition-all"
                style={{ background: open === i ? 'rgba(79,143,255,0.04)' : 'transparent' }}
                aria-expanded={open === i}
              >
                <span className="text-sm font-semibold text-white">{faq.q}</span>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ background: open === i ? 'rgba(79,143,255,0.2)' : 'rgba(255,255,255,0.06)' }}
                >
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke={open === i ? '#4f8fff' : 'currentColor'} strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12M6 12h12" />
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="px-6 pb-5">
                      <div className="h-px mb-4" style={{ background: 'rgba(79,143,255,0.15)' }} />
                      <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Still have questions?{' '}
            <a href="#" className="text-blue-400 hover:text-blue-300 transition-colors smooth-underline font-medium">
              Chat with our team →
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
