import type { Metadata, Viewport } from 'next';
import { Inter, Caveat, Kalam } from 'next/font/google';
import './globals.css';
import PWARegistrar from '@/components/PWARegistrar';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-script',
  display: 'swap',
});

const kalam = Kalam({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-hand',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Arshan N Girniwale — CS Engineer & AI/ML Enthusiast',
  description:
    'Portfolio of Arshan N Girniwale — Aspiring Computer Science Engineer with hands-on experience in AI/ML and Data Science. Hackathon winner and intern at ComedKares.',
  icons: {
    icon: [
      { url: '/favicon.ico', rel: 'shortcut icon' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180' },
    ],
  },
  manifest: '/site.webmanifest',
  appleWebApp: {
    title: 'Arshan',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F0EBE3',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${caveat.variable} ${kalam.variable}`} suppressHydrationWarning>
      <body>
        {children}
        <PWARegistrar />
      </body>
    </html>
  );
}
