'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Cursor from '@/components/ui/Cursor';
import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main className="min-h-screen bg-[#030712] pt-32 pb-24 relative overflow-hidden">
        {/* Background mesh blobs */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

        <div className="container-max px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs text-blue-400 font-semibold uppercase tracking-widest bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
              Our Vision
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mt-6 tracking-tight text-white">
              Pioneering the AI Customer OS
            </h1>
            <p className="text-gray-400 mt-4 text-sm leading-relaxed">
              We are building the infrastructure that connects human intent to autonomous systems.
            </p>
          </div>

          <div className="glass-card max-w-4xl mx-auto p-10 rounded-3xl border border-white/5 bg-[#0c1324]/50 backdrop-blur-xl relative overflow-hidden space-y-8">
            <div className="space-y-4">
              <h2 className="text-xl font-bold text-white">The Paradigm Shift</h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                Traditional platforms were created as passive databases to record static customer interactions. They require endless manual inputs, heavy pipeline mapping, and provide zero contextual agency.
              </p>
              <p className="text-gray-300 text-sm leading-relaxed">
                NeuralCX was built from the ground up for the AI Era. We believe the future of customer interaction belongs to autonomous systems that can ingest unstructured data, integrate instantly to major communications nodes, and serve clients automatically with semantic precision.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/5">
              <div>
                <h3 className="text-base font-bold text-white">Uncompromised Security</h3>
                <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                  We verify every integration using strict token encapsulation, double-barrier JWT protocols, and secure httpOnly cookies. Your data remains fully isolated in secure database stores.
                </p>
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Developer Friendly</h3>
                <p className="text-gray-400 text-xs mt-2 leading-relaxed">
                  Integrate your platform using full API routes, customized webhook listeners, and comprehensive audit logs that track every change made in real-time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
