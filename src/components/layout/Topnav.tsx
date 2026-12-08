'use client';

import { useSession, signOut } from 'next-auth/react';
import { Locale } from '@/lib/i18n';
import { Button } from '@/components/ui/Button';
import { LogOut, User, Languages } from 'lucide-react';

interface TopnavProps {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

export function Topnav({ locale, setLocale }: TopnavProps) {
  const { data: session } = useSession();

  return (
    <header className="h-16 border-b bg-card flex items-center justify-between px-6">
      <div className="flex items-center gap-4">
        {/* Mobile Logo placeholder */}
        <div className="md:hidden font-bold text-xl text-primary">JobTrack</div>
      </div>

      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLocale(locale === 'en' ? 'id' : 'en')}
          className="flex items-center gap-2"
        >
          <Languages className="w-4 h-4" />
          <span className="uppercase">{locale}</span>
        </Button>

        {session?.user && (
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex flex-col items-end">
              <span className="text-sm font-medium">{session.user.name}</span>
              <span className="text-xs text-muted-foreground">{session.user.email}</span>
            </div>
            {session.user.image ? (
              <img src={session.user.image} alt={session.user.name || ''} className="w-8 h-8 rounded-full border" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
                <User className="w-4 h-4" />
              </div>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => signOut({ callbackUrl: '/auth/signin' })}
              className="p-2"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}