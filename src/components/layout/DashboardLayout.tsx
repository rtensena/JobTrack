'use client';

import { useState } from 'react';
import { Locale } from '@/lib/i18n';
import { Sidebar } from './Sidebar';
import { Topnav } from './Topnav';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>('en');

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar locale={locale} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topnav locale={locale} setLocale={setLocale} />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto h-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}