import type { Metadata } from 'next';
import { Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { BakeryProvider } from '@/context/BakeryContext';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Cornerstone Sourdough & Bakes | Baked from Scratch',
  description:
    '7 years on the neighbourhood corner. Slow-fermented sourdough, laminated pastries & wholesale supply for local restaurants.',
  openGraph: {
    title: 'Cornerstone Sourdough & Bakes | Baked from Scratch',
    description:
      '7 years on the neighbourhood corner. Slow-fermented sourdough, laminated pastries & wholesale supply for local restaurants.',
    images: ['/assets/sourdough_hero.png'],
    type: 'website',
  },
  icons: {
    icon: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🍞</text></svg>',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable}`}>
      <body>
        <BakeryProvider>{children}</BakeryProvider>
      </body>
    </html>
  );
}
