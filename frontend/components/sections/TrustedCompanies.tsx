'use client';
import { motion } from 'framer-motion';

const COMPANIES = [
  { name: 'Stripe', logo: '◈ Stripe' },
  { name: 'Vercel', logo: '▲ Vercel' },
  { name: 'Linear', logo: '◆ Linear' },
  { name: 'Notion', logo: '● Notion' },
  { name: 'Figma', logo: '◉ Figma' },
  { name: 'Shopify', logo: '⊕ Shopify' },
  { name: 'Twilio', logo: '◈ Twilio' },
  { name: 'HubSpot', logo: '◆ HubSpot' },
  { name: 'Salesforce', logo: '☁ Salesforce' },
  { name: 'Slack', logo: '# Slack' },
  { name: 'Zendesk', logo: '⊙ Zendesk' },
  { name: 'Intercom', logo: '◉ Intercom' },
];

const MARQUEE = [...COMPANIES, ...COMPANIES];

export default function TrustedCompanies() {
  return (
    <section className="relative py-20 overflow-hidden" aria-label="Trusted by leading companies">
      <div className="neon-line mb-12" />
      <div className="container-max px-6 mb-10">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center text-sm uppercase tracking-widest font-medium"
          style={{ color: 'var(--text-muted)' }}
        >
          Powering customer experience at the world's fastest-growing companies
        </motion.p>
      </div>

      {/* Marquee */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, #030712 0%, transparent 100%)' }} />
        <div className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(-90deg, #030712 0%, transparent 100%)' }} />

        <div className="flex overflow-hidden">
          <div className="marquee-track flex gap-8 items-center min-w-max py-2">
            {MARQUEE.map((company, i) => (
              <div
                key={`${company.name}-${i}`}
                className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-white/5 hover:border-blue-500/20 transition-all duration-300 group cursor-default select-none whitespace-nowrap"
                aria-label={company.name}
              >
                <span
                  className="text-base font-bold tracking-tight group-hover:text-blue-300 transition-colors"
                  style={{ color: 'rgba(136,146,164,0.6)' }}
                >
                  {company.logo}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="container-max px-6 mt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '$2.4B+', label: 'Revenue Generated', color: 'blue' },
            { value: '12,400+', label: 'Active Companies', color: 'purple' },
            { value: '890M+', label: 'Conversations Handled', color: 'cyan' },
            { value: '97.2%', label: 'Average CSAT Score', color: 'pink' },
          ].map(({ value, label, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 glass rounded-2xl border border-white/5 hover:border-white/10 transition-all"
            >
              <div
                className={`text-3xl font-black mb-1`}
                style={{
                  background: color === 'blue' ? 'linear-gradient(135deg, #4f8fff, #93c5fd)' :
                    color === 'purple' ? 'linear-gradient(135deg, #a855f7, #c084fc)' :
                    color === 'cyan' ? 'linear-gradient(135deg, #22d3ee, #67e8f9)' :
                    'linear-gradient(135deg, #ec4899, #f9a8d4)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                {value}
              </div>
              <div className="text-sm" style={{ color: 'var(--text-muted)' }}>{label}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="neon-line mt-12" />
    </section>
  );
}
