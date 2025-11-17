import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { Toaster } from '@/components/ui/toaster';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Toomti - AI Agent Platform for Africa',
  description:
    'Build, deploy, and manage AI agents tailored to African markets. Automate customer engagement, business processes, and data tasks.',
  keywords: [
    'AI agents',
    'Africa',
    'automation',
    'chatbots',
    'customer engagement',
    'marketplace',
  ],
  authors: [{ name: 'Toomti Team' }],
  openGraph: {
    title: 'Toomti - AI Agent Platform for Africa',
    description:
      'Build, deploy, and manage AI agents tailored to African markets.',
    type: 'website',
    locale: 'en_NG',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
