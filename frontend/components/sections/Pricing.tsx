'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

const PLANS = [
  {
    name: 'Starter',
    price: { monthly: 49, annual: 39 },
    description: 'Perfect for growing teams getting started with AI-powered support.',
    features: [
      'Up to 1,000 AI resolutions/mo',
      '3 support channels',
      'Basic analytics dashboard',
      'Email & chat support',
      '5 team members',
      '10 automation workflows',
      'Standard integrations',
    ],
    cta: 'Start Free Trial',
    color: '#4f8fff',
    popular: false,
  },
  {
    name: 'Growth',
    price: { monthly: 149, annual: 119 },
    description: 'For scaling businesses that need advanced AI and analytics.',
    features: [
      'Up to 10,000 AI resolutions/mo',
      'All 8 channels',
      'Advanced analytics & AI insights',
      'Priority support',
      'Unlimited team members',
      '100 automation workflows',
      '50+ integrations',
      'Custom AI training',
      'Predictive churn detection',
    ],
    cta: 'Start Free Trial',
    color: '#a855f7',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: { monthly: 499, annual: 399 },
    description: 'For large organizations requiring full customization and compliance.',
    features: [
      'Unlimited AI resolutions',
      'All channels + custom',
      'Enterprise analytics suite',
      'Dedicated success manager',
      'Unlimited members & workspaces',
      'Unlimited workflows',
      '200+ integrations + custom API',
      'Custom AI model fine-tuning',
      'SOC 2, HIPAA, GDPR',
      'SLA uptime guarantee',
      'Custom contracts',
    ],
    cta: 'Talk to Sales',
    color: '#22d3ee',
    popular: false,
  },
];

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  return (
    <section id="pricing" className="section-padding relative overflow-hidden" aria-label="Pricing plans">
      <div className="absolute inset-0 grid-pattern opacity-15" />

      <div className="container-max relative">
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="badge inline-flex mb-6"
          >
            💎 Pricing
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-5" style={{ letterSpacing: '-0.03em' }}
          >
            Simple, transparent pricing<br />
            <span className="gradient-text">that scales with you</span>
          </motion.h2>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <span className={`text-sm font-medium ${!annual ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className="relative w-14 h-7 rounded-full transition-all"
              style={{ background: annual ? 'linear-gradient(135deg, #4f8fff, #a855f7)' : 'rgba(255,255,255,0.1)' }}
              aria-label="Toggle billing period"
            >
              <div
                className="absolute top-0.5 w-6 h-6 rounded-full bg-white shadow-lg transition-all"
                style={{ left: annual ? 'calc(100% - 28px)' : '2px' }}
              />
            </button>
            <span className={`text-sm font-medium ${annual ? 'text-white' : 'text-gray-500'}`}>Annual</span>
            {annual && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: 'rgba(34,211,238,0.15)', color: '#22d3ee' }}>
                Save 20%
              </span>
            )}
          </div>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -8, scale: plan.popular ? 1.02 : 1.01 }}
              className={`relative flex flex-col rounded-2xl p-7 transition-all cursor-default ${plan.popular ? 'pricing-popular' : 'glass'}`}
              style={{
                border: plan.popular ? '1px solid rgba(168,85,247,0.3)' : '1px solid rgba(255,255,255,0.06)',
                boxShadow: plan.popular ? '0 0 60px rgba(168,85,247,0.1)' : 'none',
              }}
              data-hover
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-5"
                style={{ background: `${plan.color}15`, border: `1px solid ${plan.color}30` }}
              >
                {i === 0 ? '🚀' : i === 1 ? '⚡' : '🏢'}
              </div>

              <div className="text-lg font-bold text-white mb-1">{plan.name}</div>
              <div className="text-sm mb-5" style={{ color: 'var(--text-muted)' }}>{plan.description}</div>

              {/* Price */}
              <div className="flex items-end gap-1 mb-6">
                <span className="text-5xl font-black text-white" style={{ letterSpacing: '-0.04em' }}>
                  ${annual ? plan.price.annual : plan.price.monthly}
                </span>
                <span className="text-sm mb-2" style={{ color: 'var(--text-muted)' }}>/mo</span>
              </div>

              {/* CTA */}
              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm mb-6 transition-all ${plan.popular ? 'btn-primary' : 'btn-ghost'}`}
                style={!plan.popular ? { borderColor: `${plan.color}40`, color: plan.color } : {}}
              >
                {plan.cta}
              </button>

              <div className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                What's included:
              </div>

              {/* Features */}
              <ul className="flex flex-col gap-2.5">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <div
                      className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: `${plan.color}20` }}
                    >
                      <svg className="w-2.5 h-2.5" fill={plan.color} viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <span style={{ color: 'rgba(240,244,255,0.7)' }}>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Trust row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 mt-12 text-sm"
          style={{ color: 'var(--text-muted)' }}
        >
          {['✓ 14-day free trial', '✓ No credit card required', '✓ Cancel anytime', '✓ Data migration included', '✓ 24/7 support'].map((item) => (
            <span key={item}>{item}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
