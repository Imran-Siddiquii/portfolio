import type { Metadata } from 'next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Mohd Imran — Frontend-Focused Full-Stack Engineer',
  description:
    'Portfolio of Mohd Imran, a frontend-focused full-stack engineer building fast, scalable web and mobile products with React, Next.js, TypeScript, and Laravel.',
  openGraph: {
    title: 'Mohd Imran — Frontend-Focused Full-Stack Engineer',
    description: 'Explore selected work, professional experience, and engineering skills.',
    url: 'https://imransiddiqui.info',
    images: [
      {
        url: 'https://imransiddiqui.info/og-image.jpeg',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mohd Imran — Frontend-Focused Full-Stack Engineer',
    description: 'Explore selected work, professional experience, and engineering skills.',
    images: ['https://imransiddiqui.info/og-image.jpeg'],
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
