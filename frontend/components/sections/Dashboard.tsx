'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const TABS = ['Conversations', 'Analytics', 'Automation', 'Segments'];

function ConvoTab() {
  const conversations = [
    { user: 'Sarah M.', msg: "My order hasn't arrived yet, it's been 5 days", time: '2m ago', status: 'resolved', sentiment: '😊' },
    { user: 'James K.', msg: 'Can I upgrade my plan mid-cycle?', time: '5m ago', status: 'ai', sentiment: '🤖' },
    { user: 'Priya S.', msg: 'The dashboard is showing wrong data', time: '8m ago', status: 'pending', sentiment: '😤' },
    { user: 'Alex R.', msg: 'Love the new features! Question about API limits', time: '12m ago', status: 'resolved', sentiment: '😍' },
  ];
  return (
    <div className="flex flex-col gap-3">
      {conversations.map((c, i) => (
        <motion.div
          key={c.user}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-start gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {c.user[0]}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-0.5">
              <span className="text-sm font-medium text-white">{c.user}</span>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{c.time}</span>
            </div>
            <p className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>{c.sentiment} {c.msg}</p>
          </div>
          <div className={`px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${
            c.status === 'resolved' ? 'bg-green-500/20 text-green-400' :
            c.status === 'ai' ? 'bg-blue-500/20 text-blue-400' :
            'bg-yellow-500/20 text-yellow-400'
          }`}>
            {c.status === 'ai' ? '🤖 AI' : c.status}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function AnalyticsTab() {
  const metrics = [
    { name: 'Resolution Rate', value: 89, color: '#4f8fff' },
    { name: 'First Contact', value: 76, color: '#a855f7' },
    { name: 'CSAT Score', value: 97, color: '#22d3ee' },
    { name: 'Avg. Handle Time', value: 62, color: '#ec4899' },
  ];
  return (
    <div className="space-y-4">
      {metrics.map((m, i) => (
        <div key={m.name}>
          <div className="flex justify-between text-sm mb-1.5">
            <span style={{ color: 'var(--text-secondary)' }}>{m.name}</span>
            <span className="font-bold text-white">{m.value}%</span>
          </div>
          <div className="h-2 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: m.color }}
              initial={{ width: 0 }}
              animate={{ width: `${m.value}%` }}
              transition={{ duration: 1, delay: i * 0.15, ease: 'easeOut' }}
            />
          </div>
        </div>
      ))}
      <div className="grid grid-cols-2 gap-3 mt-4">
        {[{ v: '2.1s', l: 'Avg Response' }, { v: '4.9/5', l: 'Rating' }].map(({ v, l }) => (
          <div key={l} className="glass rounded-xl p-3 text-center">
            <div className="text-xl font-bold gradient-text">{v}</div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AutomationTab() {
  const flows = [
    { name: 'Churn Prevention', active: true, triggers: 234 },
    { name: 'Onboarding Journey', active: true, triggers: 1289 },
    { name: 'Re-engagement', active: false, triggers: 89 },
    { name: 'Upsell Campaign', active: true, triggers: 456 },
  ];
  return (
    <div className="space-y-3">
      {flows.map((f, i) => (
        <motion.div
          key={f.name}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-center justify-between p-3 rounded-xl glass hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full ${f.active ? 'bg-green-400 animate-pulse' : 'bg-gray-600'}`} />
            <div>
              <div className="text-sm font-medium text-white">{f.name}</div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{f.triggers} triggers today</div>
            </div>
          </div>
          <div className={`text-xs px-2 py-1 rounded-full ${f.active ? 'bg-green-500/20 text-green-400' : 'bg-gray-700 text-gray-400'}`}>
            {f.active ? 'Active' : 'Paused'}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function SegmentsTab() {
  const segments = [
    { name: 'Power Users', count: '12,431', color: '#4f8fff' },
    { name: 'At-Risk', count: '2,089', color: '#f59e0b' },
    { name: 'Champions', count: '4,567', color: '#22d3ee' },
    { name: 'Churned', count: '891', color: '#ef4444' },
  ];
  return (
    <div className="space-y-3">
      {segments.map((s, i) => (
        <motion.div
          key={s.name}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1 }}
          className="flex items-center gap-3 p-3 rounded-xl glass"
        >
          <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: s.color, boxShadow: `0 0 8px ${s.color}` }} />
          <span className="text-sm text-white flex-1">{s.name}</span>
          <span className="text-sm font-bold" style={{ color: s.color }}>{s.count}</span>
        </motion.div>
      ))}
      <div className="mt-4 p-3 rounded-xl text-sm text-center" style={{ background: 'rgba(79,143,255,0.08)', border: '1px solid rgba(79,143,255,0.2)', color: '#93c5fd' }}>
        🤖 AI suggests targeting At-Risk users with a 20% discount
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-5%' });

  const TAB_CONTENT = [ConvoTab, AnalyticsTab, AutomationTab, SegmentsTab];
  const ActiveContent = TAB_CONTENT[activeTab];

  return (
    <section id="dashboard" className="section-padding relative overflow-hidden" aria-label="AI Dashboard Preview">
      {/* BG glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,143,255,0.06) 0%, transparent 70%)' }} />

      <div className="container-max" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6 }} className="badge inline-flex mb-6"
          >
            ✦ AI Dashboard
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-5" style={{ letterSpacing: '-0.03em' }}
          >
            Your entire customer universe,<br />
            <span className="gradient-text">visible in real time</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg max-w-xl mx-auto" style={{ color: 'var(--text-secondary)' }}
          >
            A command center that gives your team superhuman visibility into every customer, conversation, and metric.
          </motion.p>
        </div>

        {/* Dashboard UI */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glow */}
          <div className="absolute -inset-2 rounded-3xl opacity-20 pointer-events-none"
            style={{ background: 'linear-gradient(135deg, #4f8fff, #a855f7)', filter: 'blur(30px)' }} />

          <div className="relative glass-bright rounded-3xl overflow-hidden" style={{ border: '1px solid rgba(79,143,255,0.2)' }}>
            {/* Top bar */}
            <div className="flex items-center justify-between px-6 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}>
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="text-xs font-medium gradient-text">NeuralCX Command Center</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>Live · 342 active sessions</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 min-h-[480px]">
              {/* Sidebar */}
              <div className="md:col-span-3 p-4 flex flex-col gap-2" style={{ borderRight: '1px solid rgba(255,255,255,0.04)', background: 'rgba(0,0,0,0.2)' }}>
                <div className="text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--text-muted)' }}>Navigation</div>
                {['Overview', 'Conversations', 'AI Agents', 'Analytics', 'Segments', 'Automations', 'Integrations', 'Settings'].map((item, i) => (
                  <div key={item} className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg cursor-pointer text-sm transition-all ${i === 0 ? 'text-blue-300 font-medium' : 'hover:bg-white/5'}`}
                    style={{ background: i === 0 ? 'rgba(79,143,255,0.12)' : '', border: i === 0 ? '1px solid rgba(79,143,255,0.2)' : 'none', color: i === 0 ? '#93c5fd' : 'rgba(136,146,164,0.7)' }}>
                    <span>{item}</span>
                  </div>
                ))}
                <div className="mt-auto p-3 rounded-xl" style={{ background: 'rgba(168,85,247,0.08)', border: '1px solid rgba(168,85,247,0.2)' }}>
                  <div className="text-xs text-purple-300 mb-1 font-medium">AI Suggestion</div>
                  <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>2,089 at-risk users detected</div>
                </div>
              </div>

              {/* Main */}
              <div className="md:col-span-9 p-6">
                {/* Metric cards */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                  {[
                    { label: 'Open Tickets', value: '1,247', change: '-12%', up: false },
                    { label: 'AI Resolved', value: '89%', change: '+18%', up: true },
                    { label: 'Avg. CSAT', value: '97.2', change: '+2.1%', up: true },
                    { label: 'MRR Impact', value: '$48K', change: '+34%', up: true },
                  ].map(({ label, value, change, up }, i) => (
                    <motion.div
                      key={label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="glass rounded-xl p-3"
                    >
                      <div className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>{label}</div>
                      <div className="text-lg font-bold text-white">{value}</div>
                      <div className={`text-xs font-medium ${up ? 'text-green-400' : 'text-red-400'}`}>{change}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Tabs */}
                <div className="flex gap-1 mb-4 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
                  {TABS.map((tab, i) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(i)}
                      className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all ${activeTab === i ? 'text-white' : 'hover:text-white/70'}`}
                      style={{
                        background: activeTab === i ? 'rgba(79,143,255,0.2)' : 'transparent',
                        color: activeTab === i ? '#93c5fd' : 'rgba(136,146,164,0.6)',
                        border: activeTab === i ? '1px solid rgba(79,143,255,0.3)' : 'none',
                      }}
                    >
                      {tab}
                    </button>
                  ))}
                </div>

                {/* Tab content */}
                <div className="glass rounded-xl p-4 min-h-[240px]">
                  <ActiveContent />
                </div>
              </div>
            </div>
          </div>

          {/* Floating info cards */}
          <motion.div
            className="absolute -right-4 top-24 card-float"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="glass-bright rounded-xl p-3 w-44 border border-white/10 shadow-2xl">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">🤖</span>
                <span className="text-xs font-medium text-white">AI Agent</span>
              </div>
              <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>Resolved 847 tickets today</div>
              <div className="mt-2 h-1.5 rounded-full bg-white/5 overflow-hidden">
                <div className="h-full rounded-full w-[89%]" style={{ background: 'linear-gradient(90deg, #4f8fff, #a855f7)' }} />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="absolute -left-4 bottom-24 card-float-delayed"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <div className="glass-bright rounded-xl p-3 w-44 border border-white/10 shadow-2xl">
              <div className="text-xs font-medium text-white mb-1">Churn Alert ⚠️</div>
              <div className="text-xs mb-2" style={{ color: 'var(--text-secondary)' }}>12 high-value at risk</div>
              <button className="w-full py-1 rounded-lg text-xs font-medium" style={{ background: 'rgba(168,85,247,0.2)', color: '#c084fc' }}>
                Run Campaign →
              </button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
