'use client';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Cursor from '@/components/ui/Cursor';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, Globe, ArrowRight } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSent(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <>
      <Cursor />
      <Navbar />
      <main className="min-h-screen bg-[#030712] pt-32 pb-24 relative overflow-hidden">
        {/* Background mesh */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" />

        <div className="container-max px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs text-blue-400 font-semibold uppercase tracking-widest bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
              Get in Touch
            </span>
            <h1 className="text-4xl md:text-5xl font-bold mt-6 tracking-tight text-white">
              Connect with NeuralCX
            </h1>
            <p className="text-gray-400 mt-4 text-sm leading-relaxed">
              Have questions about security, integration, or custom pricing? Drop us a line.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {/* Left: Contact Info */}
            <div className="space-y-8 flex flex-col justify-center">
              <div className="space-y-3">
                <h3 className="text-xl font-bold text-white">Let's talk scale</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Our systems are designed to operate globally. We provide full sandbox setups, enterprise compliance assistance, and custom integration routing.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-blue-400">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">General Inquiries</p>
                    <p className="text-sm font-medium">hello@neuralcx.ai</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-gray-300">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-purple-400">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Support Center</p>
                    <p className="text-sm font-medium">support@neuralcx.ai</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-gray-300">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-cyan-400">
                    <Globe size={18} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold">Global Headquarters</p>
                    <p className="text-sm font-medium">San Francisco, CA</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="glass-card p-8 rounded-3xl border border-white/5 bg-[#0c1324]/50 backdrop-blur-xl relative">
              {sent ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-green-400">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-white">Message Ingested!</h3>
                  <p className="text-gray-400 text-sm">
                    Thank you. A representative will contact you within 12 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="cname" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Your Name</label>
                    <input
                      id="cname"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
                      placeholder="Jane Doe"
                    />
                  </div>

                  <div>
                    <label htmlFor="cemail" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Work Email</label>
                    <input
                      id="cemail"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50"
                      placeholder="jane@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="cmessage" className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Your Message</label>
                    <textarea
                      id="cmessage"
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 resize-none"
                      placeholder="Describe your requirements..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn-primary w-full py-3 justify-center flex items-center gap-2 text-sm font-semibold"
                  >
                    {sending ? 'Sending Payload...' : 'Send Message'} <ArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

// Inline placeholder if CheckCircle2 not imported
function CheckCircle2({ size }: { size: number }) {
  return (
    <svg className={`w-${size/4} h-${size/4}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
  );
}
