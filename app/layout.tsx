import type { Metadata } from 'next';
import { Space_Grotesk, DM_Sans, Fira_Code } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
});

const firaCode = Fira_Code({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VENI_VIDI_EXPLOIT | Capture The Flag Team',
  description:
    'We are VENI_VIDI_EXPLOIT — an elite Capture The Flag cybersecurity team. We compete, we learn, we hack.',
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    images: ['/opengraph-image.svg'],
  },
};

import MouseGlow from '@/components/MouseGlow';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${spaceGrotesk.variable} ${dmSans.variable} ${firaCode.variable}`}
      >
        <MouseGlow />
        {children}
      </body>
    </html>
  );
}
