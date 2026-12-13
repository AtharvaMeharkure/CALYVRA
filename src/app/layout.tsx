import type { Metadata } from 'next';
import { Bag } from '@/components/Bag';
import { BagProvider } from '@/components/BagContext';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { VisitTracker } from '@/components/VisitTracker';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'CALYVRA — Maison de Parfum',
    template: '%s | CALYVRA',
  },
  description:
    'Four eaux de parfum by CALYVRA: Gilded Queen, Royal Aura, Velvet Joker, and Aqua Mystique. Order 10 ml, 20 ml, and 60 ml bottles across India.',
  icons: {
    icon: '/favicon.svg',
  },
  openGraph: {
    title: 'CALYVRA — Maison de Parfum',
    description:
      'Four eaux de parfum. Pick your card. Gilded Queen, Royal Aura, Velvet Joker, and Aqua Mystique.',
    type: 'website',
    images: [{ url: '/images/logo.webp', alt: 'CALYVRA — Maison de Parfum' }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;1,9..144,500;1,9..144,800&family=Manrope:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <div className="calyvra-bg" aria-hidden="true">
          <div className="calyvra-bg-img" />
        </div>
        <BagProvider>
          <VisitTracker />
          <Header />
          <Bag />
          <main>{children}</main>
          <Footer />
        </BagProvider>
      </body>
    </html>
  );
}
