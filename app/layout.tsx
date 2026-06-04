import type { Metadata } from 'next';
import { Geist } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import FloatingButtons from '@/components/FloatingButtons';

const geist = Geist({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'JJ Power Tech - Turbine & Generator Services',
  description: 'The doctors for turbines and generators. Expert overhauling, maintenance, and repair services for industrial power generation equipment. 24/7 support available.',
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased`} style={{ backgroundColor: '#F0F4FF' }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
