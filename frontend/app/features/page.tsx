'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Cursor from '@/components/ui/Cursor';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  Cpu, 
  Layers, 
  UploadCloud, 
  MessageSquare, 
  Lock 
} from 'lucide-react';

export default function FeaturesPage() {
  const features = [
    {
      title: 'Global Integrations Router',
      desc: 'Seamlessly map WhatsApp Business, Twilio voice, and MSG91 messaging nodes within seconds.',
      icon: Layers,
      color: 'from-blue-500 to-indigo-500',
    },
    {
      title: 'Google Gemini Core',
      desc: 'Utilize next-generation large language model semantic parsing natively out of the box.',
      icon: Cpu,
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'Secure File Vault',
      desc: 'Store enterprise datasets, transaction sheets, and media directly within secure binary database payloads.',
      icon: UploadCloud,
      color: 'from-cyan-500 to-blue-500',
    },
    {
      title: 'JWT Session Shielding',
      desc: 'Next-generation cookie encryption, double-token authentication, and CSRF protection.',
      icon: Lock,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  return (
    <>
      <Cursor />
      <Navbar />
      <main className="min-h-screen bg-[#030712] pt-32 pb-24 relative overflow-hidden">
        {/* Background mesh */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

        <div className="container-max px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs text-blue-400 font-semibold uppercase tracking-widest bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
              Core Capabilities
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mt-6 tracking-tight text-white">
              The Next-Gen Customer OS Foundation
            </h1>
            <p className="text-gray-400 mt-4 text-sm leading-relaxed">
              Explore the enterprise-grade foundational stack designed to empower autonomous customer experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {features.map((f, idx) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className="glass-card p-8 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors"
                >
                  <div className={`p-4 rounded-xl bg-gradient-to-br ${f.color} w-14 h-14 flex items-center justify-center text-white mb-6`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{f.title}</h3>
                  <p className="text-gray-400 text-sm mt-3 leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
