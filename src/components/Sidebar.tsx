import React from 'react';
import { LayoutDashboard, Briefcase, Columns, Calendar, BarChart3, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  isOpen: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentTab, setCurrentTab, isOpen }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'applications', label: 'Applications', icon: Briefcase },
    { id: 'board', label: 'Application Board', icon: Columns },
    { id: 'interviews', label: 'Interviews', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-[rgb(var(--bg-secondary))] border-r border-[rgb(var(--border-primary))] flex flex-col h-screen transition-transform duration-300 lg:translate-x-0 lg:fixed lg:top-16 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="p-6 flex items-center space-x-3 border-b border-[rgb(var(--border-primary))]">
        <div className="w-8 h-8 rounded-lg bg-primary-600 text-white flex items-center justify-center font-bold text-lg">
          J
        </div>
        <div>
          <h1 className="font-semibold text-[rgb(var(--text-primary))] tracking-tight">JobTrack</h1>
          <p className="text-xs text-[rgb(var(--text-muted))]">Professional Edition</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[rgb(var(--bg-primary))] text-[rgb(var(--text-primary))] shadow-sm'
                  : 'text-[rgb(var(--text-secondary))] hover:bg-[rgb(var(--bg-tertiary))] hover:text-[rgb(var(--text-primary))]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-primary-600' : 'text-[rgb(var(--text-muted))]'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[rgb(var(--border-primary))]">
        <div className="flex items-center space-x-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-[rgb(var(--bg-tertiary))] flex items-center justify-center text-[rgb(var(--text-secondary))] font-medium text-xs">
            JD
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[rgb(var(--text-primary))] truncate">John Doe</p>
            <p className="text-xs text-[rgb(var(--text-muted))] truncate">john@example.com</p>
          </div>
          <button className="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))]">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
};
