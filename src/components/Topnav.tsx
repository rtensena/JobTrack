import React, { useEffect, useState } from 'react';
import { Search, Bell, Sun, Moon, Monitor } from 'lucide-react';

interface TopnavProps {
  title: string;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onAddClick: () => void;
}

type Theme = 'light' | 'dark' | 'system';

export const Topnav: React.FC<TopnavProps> = ({ title, searchTerm, setSearchTerm, onAddClick }) => {
  const [theme, setTheme] = useState<Theme>('system');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem('theme') as Theme | null;
      if (saved) {
        setTheme(saved);
      }
    } catch (e) {}
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.classList.remove('light', 'dark');
    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.add(prefersDark ? 'dark' : 'light');
    } else {
      root.classList.add(theme);
    }
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }, [theme, mounted]);

  if (!mounted) {
    return (
      <header className="h-16 border-b border-[rgb(var(--border-primary))] bg-[rgb(var(--bg-secondary))] flex items-center justify-between px-8 lg:px-8 sticky top-0 z-10">
        <h2 className="text-xl font-semibold text-[rgb(var(--text-primary))] tracking-tight">{title}</h2>
        <div className="flex items-center space-x-4" />
      </header>
    );
  }

  const ThemeIcon = () => {
    if (theme === 'dark') return <Moon className="w-5 h-5" />;
    if (theme === 'light') return <Sun className="w-5 h-5" />;
    return <Monitor className="w-5 h-5" />;
  };

  return (
    <header className="h-16 border-b border-[rgb(var(--border-primary))] bg-[rgb(var(--bg-secondary))] flex items-center justify-between px-8 lg:px-8 sticky top-0 z-10 transition-colors duration-200">
      <h2 className="text-xl font-semibold text-[rgb(var(--text-primary))] tracking-tight">{title}</h2>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[rgb(var(--text-muted))]" />
          <input
            type="text"
            placeholder="Search company or position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64 pl-9 pr-4 py-1.5 bg-[rgb(var(--bg-tertiary))] border border-[rgb(var(--border-primary))] rounded-lg text-sm text-[rgb(var(--text-primary))] focus:outline-none focus:ring-2 focus:ring-primary-500/10 focus:border-primary-500 placeholder:text-[rgb(var(--text-muted))]"
          />
        </div>

        <button className="relative p-2 text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] rounded-lg hover:bg-[rgb(var(--bg-tertiary))] transition-colors" aria-label="Notifications">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-sky-500 rounded-full" />
        </button>

        <div className="flex items-center gap-1 p-1 bg-[rgb(var(--bg-tertiary))] rounded-lg" role="group" aria-label="Theme selection">
          {(['light', 'dark', 'system'] as Theme[]).map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`p-2 rounded-md text-[rgb(var(--text-muted))] transition-all duration-200 ${
                theme === t
                  ? 'bg-[rgb(var(--bg-secondary))] text-[rgb(var(--text-primary))] shadow-sm'
                  : 'hover:text-[rgb(var(--text-primary))] hover:bg-[rgb(var(--bg-secondary))]'
              }`}
              aria-label={`Switch to ${t} mode`}
              aria-pressed={theme === t}
            >
              {t === 'light' && <Sun className="w-4 h-4" />}
              {t === 'dark' && <Moon className="w-4 h-4" />}
              {t === 'system' && <Monitor className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
};
