import type { Metadata } from 'next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

const title = 'Mohd Imran | Frontend Engineer';
const description =
  'Frontend engineer with 4+ years of experience building React, Next.js, and TypeScript applications for hospitality, data management, and classifieds.';
const socialImage = {
  url: '/og-image.jpeg',
  width: 500,
  height: 500,
  alt: 'Mohd Imran portfolio preview',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://imransiddiqui.space'),
  title,
  description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    title,
    description,
    images: [socialImage],
  },
  twitter: {
    card: 'summary',
    title,
    description,
    images: [socialImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children} <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
