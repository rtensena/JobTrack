'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Briefcase, 
  Kanban, 
  Calendar, 
  BarChart2, 
  Settings 
} from 'lucide-react';
import { Locale, t } from '@/lib/i18n';

interface SidebarProps {
  locale: Locale;
}

export function Sidebar({ locale }: SidebarProps) {
  const pathname = usePathname();

  const navItems = [
    { href: '/dashboard', label: t(locale, 'dashboard'), icon: LayoutDashboard },
    { href: '/applications', label: t(locale, 'applications'), icon: Briefcase },
    { href: '/board', label: t(locale, 'board'), icon: Kanban },
    { href: '/interviews', label: t(locale, 'interviews'), icon: Calendar },
    { href: '/analytics', label: t(locale, 'analytics'), icon: BarChart2 },
    { href: '/settings', label: t(locale, 'settings'), icon: Settings },
  ];

  return (
    <aside className="w-64 border-r bg-card hidden md:flex flex-col">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl tracking-tight text-primary">
          <Briefcase className="w-8 h-8" />
          <span>JobTrack</span>
        </Link>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors
                ${isActive 
                  ? 'bg-primary text-primary-foreground' 
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                }
              `}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}