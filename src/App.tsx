import React, { useState } from 'react';
import { Dashboard, Applications, ApplicationBoard, Interviews, Analytics, Settings } from './pages';
import { Sidebar } from './components/Sidebar';
import { Topnav } from './components/Topnav';
import { Menu, X } from 'lucide-react';

const pages = [
  { id: 'dashboard', label: 'Dashboard', component: Dashboard },
  { id: 'applications', label: 'Applications', component: Applications },
  { id: 'board', label: 'Application Board', component: ApplicationBoard },
  { id: 'interviews', label: 'Interviews', component: Interviews },
  { id: 'analytics', label: 'Analytics', component: Analytics },
  { id: 'settings', label: 'Settings', component: Settings },
];

const App: React.FC = () => {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const CurrentPage = pages.find(p => p.id === currentTab)?.component || Dashboard;

  return (
    <div className="min-h-screen bg-[rgb(var(--bg-primary))] flex">
      <button
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[rgb(var(--bg-secondary))] border border-[rgb(var(--border-primary))] rounded-lg shadow-lg"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open menu"
      >
        <Menu className="w-6 h-6 text-[rgb(var(--text-primary))]" />
      </button>

      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} isOpen={sidebarOpen} />

      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0 lg:ml-64 lg:border-l lg:border-[rgb(var(--border-primary))]">
        <Topnav
          title={pages.find(p => p.id === currentTab)?.label || 'JobTrack'}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onAddClick={() => {
            // Handled by each page's internal state
          }}
        />

        <main className="flex-1 overflow-auto p-6 lg:p-8">
          <CurrentPage />
        </main>
      </div>
    </div>
  );
};

export default App;