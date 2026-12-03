import React from 'react';
import { Search, Bell } from 'lucide-react';

interface TopnavProps {
  title: string;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onAddClick: () => void;
}

export const Topnav: React.FC<TopnavProps> = ({ title, searchTerm, setSearchTerm, onAddClick }) => {
  return (
    <header className="h-16 border-b border-slate-200 bg-white px-8 flex items-center justify-between sticky top-0 z-10">
      <h2 className="text-xl font-semibold text-slate-900 tracking-tight">{title}</h2>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search company or position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-64 pl-9 pr-4 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
          />
        </div>

        <button className="relative p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-sky-500 rounded-full" />
        </button>

        <button
          onClick={onAddClick}
          className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm"
        >
          Add Application
        </button>
      </div>
    </header>
  );
};
