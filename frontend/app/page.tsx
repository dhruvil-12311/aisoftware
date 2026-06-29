import Navbar from '@/components/Navbar';
import Hero from '@/components/sections/Hero';
import TrustedCompanies from '@/components/sections/TrustedCompanies';
import Features from '@/components/sections/Features';
import Dashboard from '@/components/sections/Dashboard';
import Integrations from '@/components/sections/Integrations';
import Workflow from '@/components/sections/Workflow';
import Statistics from '@/components/sections/Statistics';
import Testimonials from '@/components/sections/Testimonials';
import Pricing from '@/components/sections/Pricing';
import FAQ from '@/components/sections/FAQ';
import CTA from '@/components/sections/CTA';
import Footer from '@/components/Footer';
import Cursor from '@/components/ui/Cursor';

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <TrustedCompanies />
        <Features />
        <Dashboard />
        <Integrations />
        <Workflow />
        <Statistics />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
