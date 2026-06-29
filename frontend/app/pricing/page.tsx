'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Cursor from '@/components/ui/Cursor';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Link from 'next/link';

export default function PricingPage() {
  const plans = [
    {
      name: 'Developer Sandbox',
      price: '$0',
      desc: 'Perfect for local testing and building out onboarding flow integration.',
      features: [
        'Prisma & Postgres connection',
        'Uploads up to 5MB capacity',
        'Secure JWT credentials cookies',
        'Single developer workspace',
      ],
      cta: 'Start Free',
      popular: false,
    },
    {
      name: 'Growth Space',
      price: '$49',
      desc: 'For small business looking to connect production nodes and keys.',
      features: [
        'Unlimited API Key generation',
        'Google Gemini Model routing',
        'Twilio telephony integration',
        'MSG91 WhatsApp hooks',
        'Advanced audit trails',
      ],
      cta: 'Upgrade Workspace',
      popular: true,
    },
    {
      name: 'Enterprise Scale',
      price: 'Custom',
      desc: 'Custom SLA, dedicated hosting structures, and compliance logs.',
      features: [
        'Dedicated Postgres instances',
        'Unlimited upload capacity',
        'Full custom SAML / SSO',
        'Direct Twilio carrier integration',
        'SLA health logs',
      ],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <>
      <Cursor />
      <Navbar />
      <main className="min-h-screen bg-[#030712] pt-32 pb-24 relative overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />

        <div className="container-max px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs text-blue-400 font-semibold uppercase tracking-widest bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
              Subscription Plans
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mt-6 tracking-tight text-white">
              Sleek plans for any scale
            </h1>
            <p className="text-gray-400 mt-4 text-sm leading-relaxed">
              Start for free with local developer verification and upgrade as your connection traffic scales up.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((p, idx) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className={`glass-card p-8 rounded-3xl border relative flex flex-col justify-between ${
                  p.popular 
                    ? 'border-blue-500/30 bg-gradient-to-br from-[#0c1324] to-[#080e1e]' 
                    : 'border-white/5 bg-[#030712]/50'
                }`}
              >
                {p.popular && (
                  <span className="absolute top-4 right-4 text-[10px] uppercase font-bold tracking-wider text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full">
                    Most Popular
                  </span>
                )}
                <div>
                  <h3 className="text-lg font-bold text-white">{p.name}</h3>
                  <div className="flex items-baseline gap-2 mt-4">
                    <span className="text-4xl font-extrabold text-white">{p.price}</span>
                    {p.price !== 'Custom' && <span className="text-gray-400 text-xs">/month</span>}
                  </div>
                  <p className="text-gray-400 text-xs mt-3 leading-relaxed">{p.desc}</p>
                  
                  <ul className="space-y-3 mt-8 border-t border-white/5 pt-6">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-xs text-gray-300">
                        <Check size={14} className="text-blue-400 flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Link href="/signup">
                    <button className={`w-full py-3 text-sm font-semibold rounded-xl transition-all ${
                      p.popular 
                        ? 'btn-primary' 
                        : 'bg-white/5 border border-white/10 hover:bg-white/10 text-white'
                    }`}>
                      {p.cta}
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
