'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Cursor from '@/components/ui/Cursor';

export default function PrivacyPage() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main className="min-h-screen bg-[#030712] pt-32 pb-24 text-gray-300">
        <div className="container-max px-6 max-w-4xl">
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Privacy Policy</h1>
          <p className="text-gray-500 text-xs mb-8">Last Updated: June 2026</p>

          <div className="space-y-6 text-sm leading-relaxed">
            <p>
              At NeuralCX, we prioritize the protection and confidentiality of user data. This Privacy Policy details how we collect, store, process, and secure credential configurations, user accounts, and uploaded binary data.
            </p>

            <h2 className="text-lg font-semibold text-white mt-8">1. Information We Collect</h2>
            <p>
              We collect profile details (name, email), workspace credentials (company parameters), and security access values (JWT tokens). We also securely store binary files uploaded by users to the database vault. We do not store raw third-party integration secret tokens on our servers; they are encrypted in transit and at rest.
            </p>

            <h2 className="text-lg font-semibold text-white mt-8">2. How We Use Information</h2>
            <p>
              We use gathered parameters to route API payloads to third-party providers (Google Gemini, Twilio, MSG91, Meta WhatsApp) on your behalf, run secure validation steps, manage user sessions via cookies, and display audit logs to track active session operations.
            </p>

            <h2 className="text-lg font-semibold text-white mt-8">3. Data Security and Isolation</h2>
            <p>
              We maintain absolute tenant isolation. Database structures isolate credentials and uploads by company ID. Session authorization is managed via cryptographically signed JWT cookies containing secure, httpOnly properties that prevent script injection or cross-site tampering.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
