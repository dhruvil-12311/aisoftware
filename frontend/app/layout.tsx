import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NeuralCX – AI Customer Operating System | Intelligent Engagement Platform",
  description: "NeuralCX is the world's most advanced AI-powered Customer Operating System. Unify support, sales, and marketing with autonomous AI agents that understand, predict, and delight every customer at scale.",
  keywords: "AI customer platform, customer engagement, AI CRM, intelligent support, customer OS, AI agents, automated customer success",
  authors: [{ name: "NeuralCX" }],
  openGraph: {
    title: "NeuralCX – AI Customer Operating System",
    description: "The world's most advanced AI-powered Customer Engagement Platform",
    type: "website",
    url: "https://neuralcx.ai",
  },
  twitter: {
    card: "summary_large_image",
    title: "NeuralCX – AI Customer Operating System",
    description: "Unify your customer experience with autonomous AI agents",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
