'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Cursor from '@/components/ui/Cursor';

export default function TermsPage() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main className="min-h-screen bg-[#030712] pt-32 pb-24 text-gray-300">
        <div className="container-max px-6 max-w-4xl">
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Terms of Service</h1>
          <p className="text-gray-500 text-xs mb-8">Last Updated: June 2026</p>

          <div className="space-y-6 text-sm leading-relaxed">
            <p>
              By accessing or using the NeuralCX platform, you agree to comply with and be bound by the following Terms of Service. Please read them carefully before creating an account.
            </p>

            <h2 className="text-lg font-semibold text-white mt-8">1. User Accounts and Verification</h2>
            <p>
              You must provide accurate profile parameters during registration. Every account must verify their email link before gaining sandbox access. Users are solely responsible for protecting their session credentials and managing their active API access keys.
            </p>

            <h2 className="text-lg font-semibold text-white mt-8">2. Integration Use and Telephony Limits</h2>
            <p>
              When configuring third-party providers (like Twilio, MSG91, Meta WhatsApp), you warrant that you hold authorized credentials to configure these services. You agree not to execute spam campaigns, malicious calling nodes, or violate local carrier regulatory policies.
            </p>

            <h2 className="text-lg font-semibold text-white mt-8">3. Intellectual Property</h2>
            <p>
              All software modules, design systems, layouts, aurora elements, and visual interfaces are the property of NeuralCX and are protected by international copyright laws. Any unauthorized reuse or reverse engineering of the platform is strictly prohibited.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
