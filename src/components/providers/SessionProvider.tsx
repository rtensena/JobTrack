'use client';

import { ReactNode } from 'react';
import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react';
import { SWRProvider } from '@/lib/swr-config';

export function SessionProvider({ children }: { children: ReactNode }) {
  return (
    <SWRProvider>
      <NextAuthSessionProvider>{children}</NextAuthSessionProvider>
    </SWRProvider>
  );
}