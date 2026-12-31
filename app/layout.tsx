import './globals.css';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { site } from '@/content/links';

export const metadata: Metadata = { metadataBase: new URL(site), title: 'Pedro Vieira' };

// Runs before the first paint, so a saved light theme does not flash dark.
const applyTheme = "try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('theme-latte')}catch{}";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyTheme }} />
      </head>
      <body className="min-h-screen">
        <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6 py-4">
          <Header />
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
