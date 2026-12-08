import type { Metadata, Viewport } from 'next';
import { SessionProvider } from '@/components/providers/SessionProvider';
import { SWRProvider } from '@/lib/swr-config';
import { Toaster } from 'sonner';
import './globals.css';

export const metadata: Metadata = {
  title: 'JobTrack',
  description: 'Track your job applications and interviews',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0f172a' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen bg-background font-sans antialiased">
        <SessionProvider>
          <SWRProvider>
            {children}
            <Toaster position="top-right" richColors />
          </SWRProvider>
        </SessionProvider>
      </body>
    </html>
  );
}