import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { AuthProvider } from '@/contexts/AuthContext';
import '@/styles/globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Cybersphere Africa | Digital Solutions for Real-World Problems',
    template: '%s | Cybersphere Africa',
  },
  description: 'From cutting-edge software and mobile apps to cybersecurity, hardware infrastructure, and professional digital training.',
  metadataBase: new URL('https://cybersphereafrica.com'),
  openGraph: {
    title: 'Cybersphere Africa',
    description: 'Digital Solutions for Real-World Problems',
    url: 'https://cybersphereafrica.com',
    siteName: 'Cybersphere Africa',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Cybersphere Africa',
    description: 'Digital Solutions for Real-World Problems',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <Header />
          <main className="min-h-screen pt-20">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
