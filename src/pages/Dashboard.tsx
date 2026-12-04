import React, { useMemo, useState } from 'react';
import { Briefcase, TrendingUp, Clock, Trophy, XCircle, Plus, Eye, ExternalLink } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';
import { initialApplications, Application } from '../data/mockData';

const Dashboard: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<Partial<Application>>({});

  const stats = useMemo(() => {
    return {
      total: applications.length,
      active: applications.filter(a => !['Rejected', 'Withdrawn', 'Offered'].includes(a.status)).length,
      interviews: applications.filter(a => a.status === 'Interview').length,
      offers: applications.filter(a => a.status === 'Offered').length,
      rejections: applications.filter(a => a.status === 'Rejected').length,
    };
  }, [applications]);

  const statusDistribution = useMemo(() => {
    const counts: Record<string, number> = {};
    applications.forEach(app => {
      counts[app.status] = (counts[app.status] || 0) + 1;
    });
    const total = applications.length || 1;
    const colors: Record<string, string> = {
      'Wishlist': '#94a3b8',
      'Applied': '#3b82f6',
      'Under Review': '#8b5cf6',
      'Assessment': '#f59e0b',
      'Interview': '#6366f1',
      'Offered': '#10b981',
      'Rejected': '#f43f5e',
      'Withdrawn': '#a1a1aa',
    };
    return Object.entries(counts).map(([status, count]) => ({
      status,
      count,
      color: colors[status] || '#94a3b8',
      percentage: Math.round((count / total) * 100),
    }));
  }, [applications]);

  const statCards = [
    { label: 'Total Applications', value: stats.total, icon: Briefcase, color: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' },
    { label: 'Active Applications', value: stats.active, icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' },
    { label: 'Interviews Scheduled', value: stats.interviews, icon: Clock, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400' },
    { label: 'Offers Received', value: stats.offers, icon: Trophy, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' },
    { label: 'Rejected', value: stats.rejections, icon: XCircle, color: 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400' },
  ];

  const handleSubmit = () => {
    const newApp: Application = {
      id: Date.now().toString(),
      ...formData
    } as Application;
    setApplications(prev => [newApp, ...prev]);
    setShowModal(false);
    setFormData({});
  };

  const employmentTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'] as const;
  const workArrangements = ['Remote', 'Hybrid', 'On-site'] as const;
  const statuses = ['Wishlist', 'Applied', 'Under Review', 'Assessment', 'Interview', 'Offered', 'Rejected', 'Withdrawn'];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Dashboard</h1>
          <p className="text-sm text-[rgb(var(--text-muted))] mt-1">Track your job search progress in one place.</p>
        </div>
        <button
          onClick={() => { setFormData({ applicationDate: new Date().toISOString().split('T')[0] }); setShowModal(true); }}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Application
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="card card-hover p-5">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${card.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold text-[rgb(var(--text-primary))]">{card.value}</p>
              <p className="text-xs text-[rgb(var(--text-muted))] mt-1">{card.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 card p-6">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Recent Applications</h3>
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th className="pb-3 pr-4 font-medium">Company</th>
                  <th className="pb-3 pr-4 font-medium">Position</th>
                  <th className="pb-3 pr-4 font-medium">Date</th>
                  <th className="pb-3 pr-4 font-medium">Status</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[rgb(var(--border-primary))]">
                {applications.slice(0, 5).map((app) => (
                  <tr key={app.id}>
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[rgb(var(--bg-tertiary))] flex items-center justify-center text-xs font-bold text-[rgb(var(--text-muted))] uppercase">
                          {app.companyName.slice(0, 2)}
                        </div>
                        <span className="font-medium text-[rgb(var(--text-primary))]">{app.companyName}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-[rgb(var(--text-secondary))]">{app.position}</td>
                    <td className="py-3 pr-4 text-[rgb(var(--text-muted))]">{new Date(app.applicationDate).toLocaleDateString()}</td>
                    <td className="py-3 pr-4"><StatusBadge status={app.status} /></td>
                    <td className="py-3">
                      <button className="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))] transition-colors"><Eye className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Application Status</h3>
          <div className="space-y-3">
            {statusDistribution.map((item) => (
              <div key={item.status}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[rgb(var(--text-secondary))] font-medium">{item.status}</span>
                  <span className="text-[rgb(var(--text-muted))]">{item.count}</span>
                </div>
                <div className="h-1.5 bg-[rgb(var(--bg-tertiary))] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="card rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-[rgb(var(--border-primary))] flex justify-between items-center">
              <h2 className="text-lg font-semibold text-[rgb(var(--text-primary))]">New Application</h2>
              <button onClick={() => { setShowModal(false); setFormData({}); }} className="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))]">×</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Company Name *</label>
                  <input
                    type="text"
                    value={formData.companyName || ''}
                    onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                    className="input"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Position *</label>
                  <input
                    type="text"
                    value={formData.position || ''}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Category</label>
                  <input
                    type="text"
                    value={formData.category || ''}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Employment Type</label>
                  <select
                    value={formData.employmentType || ''}
                    onChange={(e) => setFormData({...formData, employmentType: e.target.value as Application['employmentType']})}
                    className="input"
                  >
                    <option value="">Select</option>
                    {employmentTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Work Arrangement</label>
                  <select
                    value={formData.workArrangement || ''}
                    onChange={(e) => setFormData({...formData, workArrangement: e.target.value as Application['workArrangement']})}
                    className="input"
                  >
                    <option value="">Select</option>
                    {workArrangements.map(w => <option key={w} value={w}>{w}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location || ''}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Application Date</label>
                  <input
                    type="date"
                    value={formData.applicationDate || ''}
                    onChange={(e) => setFormData({...formData, applicationDate: e.target.value})}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Status</label>
                  <select
                    value={formData.status || ''}
                    onChange={(e) => setFormData({...formData, status: e.target.value as Application['status']})}
                    className="input"
                  >
                    <option value="">Select</option>
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Notes</label>
                  <textarea
                    value={formData.notes || ''}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    rows={3}
                    className="input"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-[rgb(var(--border-primary))]">
                <button
                  onClick={() => { setShowModal(false); setFormData({}); }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="btn-primary"
                >
                  Create Application
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
