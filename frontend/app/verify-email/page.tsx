'use client';
import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';

function VerifyEmailForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const token = searchParams.get('token');
    if (!token) {
      setError('Verification token is missing. Please check your verification link.');
      setLoading(false);
      return;
    }

    const verifyToken = async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/auth/verify-email?token=${token}`);
        const data = await response.json();

        if (!response.ok || data.success === false) {
          throw new Error(data.message || 'Verification failed.');
        }

        setSuccess(true);
        // Automatically redirect to login page after 4 seconds
        setTimeout(() => {
          router.push('/login');
        }, 4000);
      } catch (err: any) {
        setError(err.message || 'Something went wrong during verification');
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, [searchParams, router]);

  return (
    <div className="glass-card p-8 rounded-2xl border border-white/10 text-center relative overflow-hidden">
      {loading && (
        <div className="py-8">
          <div className="w-12 h-12 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4" />
          <h2 className="text-xl font-medium text-white mb-2">Verifying your email...</h2>
          <p className="text-gray-400 text-sm">Please hold on while we secure your account details.</p>
        </div>
      )}

      {error && (
        <div className="py-6">
          <div className="w-16 h-16 bg-red-500/10 border border-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-medium text-white mb-2">Verification Failed</h2>
          <p className="text-red-400 text-sm mb-6">{error}</p>
          <Link href="/login" className="btn-primary w-full justify-center flex items-center py-3">
            Go to Sign In
          </Link>
        </div>
      )}

      {success && (
        <div className="py-6">
          <div className="w-16 h-16 bg-green-500/10 border border-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-xl font-medium text-white mb-2">Email Verified!</h2>
          <p className="text-gray-400 text-sm mb-6">
            Your email has been verified successfully. Redirecting you to login page...
          </p>
          <Link href="/login" className="btn-primary w-full justify-center flex items-center py-3">
            Sign In Now
          </Link>
        </div>
      )}
    </div>
  );
}

export default function VerifyEmailPage() {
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
                <circle cx="18" cy="18" r="3" fill="#4f8fff" />
              </svg>
            </div>
            <span className="text-white font-bold text-xl tracking-tight">
              Neural<span className="gradient-text">CX</span>
            </span>
          </Link>
        </div>

        <Suspense fallback={
          <div className="glass-card p-8 rounded-2xl border border-white/10 flex items-center justify-center min-h-[300px]">
            <div className="w-8 h-8 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          </div>
        }>
          <VerifyEmailForm />
        </Suspense>
      </motion.div>
    </div>
  );
}
