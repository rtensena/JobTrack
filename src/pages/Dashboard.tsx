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
    { label: 'Total Applications', value: stats.total, icon: Briefcase, color: 'bg-slate-100 text-slate-600' },
    { label: 'Active Applications', value: stats.active, icon: TrendingUp, color: 'bg-emerald-50 text-emerald-600' },
    { label: 'Interviews Scheduled', value: stats.interviews, icon: Clock, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'Offers Received', value: stats.offers, icon: Trophy, color: 'bg-amber-50 text-amber-600' },
    { label: 'Rejected', value: stats.rejections, icon: XCircle, color: 'bg-rose-50 text-rose-600' },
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
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Track your job search progress in one place.</p>
        </div>
        <button
          onClick={() => { setFormData({ applicationDate: new Date().toISOString().split('T')[0] }); setShowModal(true); }}
          className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          New Application
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${card.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <p className="text-2xl font-bold text-slate-900">{card.value}</p>
              <p className="text-xs text-slate-500 mt-1">{card.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Recent Applications</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs text-slate-500 uppercase tracking-wide">
                  <th className="pb-3 pr-4 font-medium">Company</th>
                  <th className="pb-3 pr-4 font-medium">Position</th>
                  <th className="pb-3 pr-4 font-medium">Date</th>
                  <th className="pb-3 pr-4 font-medium">Status</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {applications.slice(0, 5).map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600 uppercase">
                          {app.companyName.slice(0, 2)}
                        </div>
                        <span className="font-medium text-slate-900">{app.companyName}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-slate-600">{app.position}</td>
                    <td className="py-3 pr-4 text-slate-500">{new Date(app.applicationDate).toLocaleDateString()}</td>
                    <td className="py-3 pr-4"><StatusBadge status={app.status} /></td>
                    <td className="py-3">
                      <button className="text-slate-400 hover:text-slate-600 transition-colors"><Eye className="w-4 h-4" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Application Status</h3>
          <div className="space-y-3">
            {statusDistribution.map((item) => (
              <div key={item.status}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 font-medium">{item.status}</span>
                  <span className="text-slate-500">{item.count}</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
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
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-900">New Application</h2>
              <button onClick={() => { setShowModal(false); setFormData({}); }} className="text-slate-400 hover:text-slate-600">×</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Company Name *</label>
                  <input
                    type="text"
                    value={formData.companyName || ''}
                    onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Position *</label>
                  <input
                    type="text"
                    value={formData.position || ''}
                    onChange={(e) => setFormData({...formData, position: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Category</label>
                  <input
                    type="text"
                    value={formData.category || ''}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Employment Type</label>
                  <select
                    value={formData.employmentType || ''}
                    onChange={(e) => setFormData({...formData, employmentType: e.target.value as Application['employmentType']})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  >
                    <option value="">Select</option>
                    {employmentTypes.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Work Arrangement</label>
                  <select
                    value={formData.workArrangement || ''}
                    onChange={(e) => setFormData({...formData, workArrangement: e.target.value as Application['workArrangement']})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  >
                    <option value="">Select</option>
                    {workArrangements.map(w => <option key={w} value={w}>{w}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location || ''}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Application Date</label>
                  <input
                    type="date"
                    value={formData.applicationDate || ''}
                    onChange={(e) => setFormData({...formData, applicationDate: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Status</label>
                  <select
                    value={formData.status || ''}
                    onChange={(e) => setFormData({...formData, status: e.target.value as Application['status']})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  >
                    <option value="">Select</option>
                    {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Notes</label>
                  <textarea
                    value={formData.notes || ''}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    rows={3}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <button
                  onClick={() => { setShowModal(false); setFormData({}); }}
                  className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800"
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
