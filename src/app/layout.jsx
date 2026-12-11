import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingCareDock from '../components/layout/FloatingCareDock';
import { MotionProvider, ScrollProgressBar } from '../components/motion/SmoothMotion';
import { siteConfig } from '../config/siteConfig';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL(siteConfig.brand.domain),
  title: {
    default: `${siteConfig.brand.name} | Cardiac & Neuro Super-Speciality`,
    template: `%s | ${siteConfig.brand.shortName}`,
  },
  description: siteConfig.brand.description,
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png' }],
    apple: [{ url: '/favicon.png' }],
  },
  openGraph: {
    title: siteConfig.brand.name,
    description: siteConfig.brand.description,
    siteName: siteConfig.brand.fullName,
    type: 'website',
    images: [{ url: '/images/hero-poster.png', width: 1672, height: 941 }],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <head>
        <link rel="preload" as="video" href="/videos/hero.mp4" type="video/mp4" />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-slate-900">
        <MotionProvider>
          <ScrollProgressBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingCareDock />
        </MotionProvider>
      </body>
    </html>
  );
}
