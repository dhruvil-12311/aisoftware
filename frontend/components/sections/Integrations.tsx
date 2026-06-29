'use client';
import { motion } from 'framer-motion';

const INTEGRATIONS = [
  { name: 'Salesforce', color: '#00a1e0', icon: '☁' },
  { name: 'HubSpot', color: '#ff7a59', icon: '⊕' },
  { name: 'Slack', color: '#4a154b', icon: '#' },
  { name: 'Stripe', color: '#635bff', icon: '◈' },
  { name: 'Intercom', color: '#1f8eff', icon: '◉' },
  { name: 'Zendesk', color: '#03363d', icon: '⊙' },
  { name: 'Shopify', color: '#95bf47', icon: '⊕' },
  { name: 'Twilio', color: '#f22f46', icon: '◈' },
  { name: 'Gmail', color: '#ea4335', icon: '✉' },
  { name: 'WhatsApp', color: '#25d366', icon: '💬' },
  { name: 'Jira', color: '#0052cc', icon: '◆' },
  { name: 'Notion', color: '#000000', icon: '●' },
  { name: 'Zapier', color: '#ff4a00', icon: '⚡' },
  { name: 'Segment', color: '#52bd94', icon: '○' },
  { name: 'Amplitude', color: '#2d72d2', icon: '◈' },
  { name: 'Mixpanel', color: '#7856ff', icon: '◉' },
];

export default function Integrations() {
  return (
    <section id="integrations" className="section-padding relative overflow-hidden" aria-label="Integrations">
      {/* BG grid */}
      <div className="absolute inset-0 grid-pattern opacity-20" />

      <div className="container-max relative">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="badge inline-flex mb-6"
          >
            ⚡ 200+ Integrations
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-5" style={{ letterSpacing: '-0.03em' }}
          >
            Connects to your entire<br />
            <span className="gradient-text">existing tech stack</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}
          >
            One-click integrations with the tools your team already loves. 
            Deploy in minutes, not months.
          </motion.p>
        </div>

        {/* Integration hub visual */}
        <div className="relative flex items-center justify-center mb-16">
          {/* Center hub */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute w-48 h-48 rounded-full pointer-events-none"
            style={{ border: '1px dashed rgba(79,143,255,0.2)' }}
          />
          <motion.div
            animate={{ rotate: [360, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="absolute w-72 h-72 rounded-full pointer-events-none"
            style={{ border: '1px dashed rgba(168,85,247,0.15)' }}
          />

          <div className="relative w-20 h-20 rounded-2xl glass-bright flex items-center justify-center"
            style={{ border: '1px solid rgba(79,143,255,0.3)', boxShadow: '0 0 40px rgba(79,143,255,0.2)' }}>
            <svg viewBox="0 0 36 36" className="w-10 h-10" fill="none">
              <circle cx="18" cy="18" r="8" stroke="#4f8fff" strokeWidth="1.5" />
              <path d="M18 10 L18 4" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M18 32 L18 26" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M10 18 L4 18" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
              <path d="M32 18 L26 18" stroke="#a855f7" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="18" cy="18" r="3" fill="#4f8fff" />
            </svg>
          </div>
        </div>

        {/* Integration cards grid */}
        <div className="integrations-grid max-w-4xl mx-auto">
          {INTEGRATIONS.map((integration, i) => (
            <motion.div
              key={integration.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ y: -4, scale: 1.05 }}
              className="flex flex-col items-center gap-2 p-4 glass rounded-xl cursor-pointer group"
              style={{ border: '1px solid rgba(255,255,255,0.06)' }}
              data-hover
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold transition-all group-hover:scale-110"
                style={{ background: `${integration.color}22`, color: integration.color, border: `1px solid ${integration.color}40` }}
              >
                {integration.icon}
              </div>
              <span className="text-xs font-medium text-center" style={{ color: 'var(--text-secondary)' }}>{integration.name}</span>
            </motion.div>
          ))}
        </div>

        {/* More integrations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6 }} className="text-center mt-10"
        >
          <div className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>
            + 180 more integrations available in our marketplace
          </div>
          <button className="btn-ghost text-sm px-6 py-3">
            Browse All Integrations →
          </button>
        </motion.div>
      </div>
    </section>
  );
}
