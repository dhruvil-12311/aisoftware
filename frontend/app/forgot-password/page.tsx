'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [token, setToken] = useState(''); // Exposed in UI only for Phase 1 foundational testing/verification

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/auth/forgot-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || 'Failed to submit password reset request.');
      }

      setSuccess(true);
      if (data.token) {
        setToken(data.token);
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-[#030712] flex items-center justify-center overflow-hidden px-4">
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-500/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-96 h-96 rounded-full bg-purple-500/10 blur-[100px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="relative w-10 h-10">
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="absolute inset-0 rounded-xl border border-blue-500/30 group-hover:border-blue-500/60 transition-colors" />
              <svg viewBox="0 0 36 36" className="relative w-full h-full p-2" fill="none">
                <circle cx="18" cy="18" r="8" stroke="#4f8fff" strokeWidth="2" />
                <path d="M18 10 L18 4" stroke="#a855f7" strokeWidth="1.5" />
                <circle cx="18" cy="18" r="3" fill="#4f8fff" />
              </svg>
            </div>
            <span className="text-white font-bold text-xl tracking-tight">
              Neural<span className="gradient-text">CX</span>
            </span>
          </Link>
          <h1 className="text-2xl font-semibold text-white mt-4">Reset password</h1>
          <p className="text-gray-400 text-sm mt-2">Enter your email and we'll help you reset it</p>
        </div>

        <div className="glass-card p-8 rounded-2xl border border-white/10 relative overflow-hidden">
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          {success ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-blue-500/10 border border-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 19v-8.93a2 2 0 01.89-1.664l8-5.333a2 2 0 012.22 0l8 5.333A2 2 0 0121 10.07V19M3 19a2 2 0 002 2h14a2 2 0 002-2M3 19l6.75-4.5M21 19l-6.75-4.5M3 10l6.75 4.5M21 10l-6.75 4.5m0 0l-1.14.76a2 2 0 01-2.22 0l-1.14-.76" />
                </svg>
              </div>
              <h2 className="text-xl font-medium text-white mb-2">Reset link generated</h2>
              <p className="text-gray-400 text-sm mb-6">
                An email has been sent. For local testing, use the token below to complete the reset.
              </p>
              {token && (
                <div className="mb-6 p-3 rounded bg-white/5 border border-white/10 text-gray-300 font-mono text-xs select-all break-all">
                  {token}
                </div>
              )}
              <Link href={`/reset-password?token=${token}`} className="btn-primary w-full justify-center flex items-center py-3 mb-3">
                Proceed to Reset Form
              </Link>
              <Link href="/login" className="text-gray-400 hover:text-white transition-colors text-sm">
                Back to Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={handleForgotPassword} className="space-y-6">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 transition-colors"
                  placeholder="name@company.com"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3 text-sm font-medium justify-center flex items-center"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  'Send Reset Link'
                )}
              </button>

              <div className="text-center text-sm">
                <Link href="/login" className="text-gray-400 hover:text-white transition-colors font-medium">
                  Back to Sign In
                </Link>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}
