import type { Metadata } from "next";
import { Suspense } from 'react';
import "./globals.css";
import PageTransition from './components/NavigationProgress';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/WhatsAppButton';
import ScrollToTopButton from './components/ScrollToTopButton';
import { siteUrl } from './site-url';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Red Elephant Travels & Tours | Sri Lanka Tour Packages",
    template: "%s | Red Elephant Travels"
  },
  description:
    "Sri Lanka tour packages with a private driver and tailor-made itinerary — culture, safaris, honeymoons and beaches, crafted by local experts since 2009.",
  verification: {
    google: "fvdNEtqYGmA8yc1lZbX7QBFSvxr8k0njkPRzpiLYv-k",
  },
  openGraph: {
    title: "Sri Lanka Tour Packages | Private & Tailor-Made Tours",
    description:
      "Sri Lanka tour packages with a private driver and tailor-made itinerary — culture, safaris, honeymoons and beaches, crafted by local experts since 2009.",
    type: "website",
    siteName: "Red Elephant Travels",
    locale: 'en_LK',
    images: [
      {
        url: `${siteUrl}/assets/home-page-hero-image.jpg`,
        width: 4097,
        height: 2561,
        alt: "Sri Lanka tour packages — scenic train journey across Nine Arches Bridge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sri Lanka Tour Packages | Private & Tailor-Made Tours",
    description:
      "Sri Lanka tour packages with a private driver and tailor-made itinerary — culture, safaris, honeymoons and beaches, crafted by local experts since 2009.",
    images: [`${siteUrl}/assets/home-page-hero-image.jpg`],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/assets/headder-logo.png' },
    ],
    shortcut: '/assets/headder-logo.png',
    apple: [
      { url: '/assets/headder-logo.png' },
    ],
  },
};

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        suppressHydrationWarning
        style={{
          margin: 0,
          padding: 0,
          background: "var(--color-dark)",
        }}
      >
        <Suspense fallback={null}>
          <PageTransition />
          <ScrollToTop />
          <ScrollToTopButton />
          <WhatsAppButton />
        </Suspense>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
