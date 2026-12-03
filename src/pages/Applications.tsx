import React, { useState, useMemo } from 'react';
import { Plus, Search, Filter, ChevronUp, ChevronDown, Eye, Trash2, Edit2, MoreHorizontal } from 'lucide-react';
import { StatusBadge, type StatusType } from '../components/StatusBadge';
import { initialApplications, Application } from '../data/mockData';

const employmentTypes = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'] as const;
const workArrangements = ['Remote', 'Hybrid', 'On-site'] as const;
const statuses: StatusType[] = ['Wishlist', 'Applied', 'Under Review', 'Assessment', 'Interview', 'Offered', 'Rejected', 'Withdrawn'];

const Applications: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>(initialApplications);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [employmentFilter, setEmploymentFilter] = useState<string>('all');
  const [workFilter, setWorkFilter] = useState<string>('all');
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({ key: 'applicationDate', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingApp, setEditingApp] = useState<Application | null>(null);
  const [formData, setFormData] = useState<Partial<Application>>({});

  const itemsPerPage = 10;

  const filteredApplications = useMemo(() => {
    let result = [...applications];

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      result = result.filter(app =>
        app.companyName.toLowerCase().includes(term) ||
        app.position.toLowerCase().includes(term)
      );
    }
    if (statusFilter !== 'all') result = result.filter(app => app.status === statusFilter);
    if (employmentFilter !== 'all') result = result.filter(app => app.employmentType === employmentFilter);
    if (workFilter !== 'all') result = result.filter(app => app.workArrangement === workFilter);

    result.sort((a, b) => {
      const aVal = a[sortConfig.key as keyof Application] ?? '';
      const bVal = b[sortConfig.key as keyof Application] ?? '';
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [applications, searchTerm, statusFilter, employmentFilter, workFilter, sortConfig]);

  const totalPages = Math.ceil(filteredApplications.length / itemsPerPage);
  const paginatedApplications = filteredApplications.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (key: string) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this application?')) {
      setApplications(prev => prev.filter(app => app.id !== id));
    }
  };

  const handleEdit = (app: Application) => {
    setEditingApp(app);
    setFormData(app);
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (editingApp) {
      setApplications(prev => prev.map(app => app.id === editingApp.id ? { ...app, ...formData } as Application : app));
    } else {
      const newApp: Application = {
        id: Date.now().toString(),
        ...formData
      } as Application;
      setApplications(prev => [newApp, ...prev]);
    }
    setShowModal(false);
    setEditingApp(null);
    setFormData({});
  };

  const SortIcon = ({ key }: { key: string }) => {
    if (sortConfig.key !== key) return <span className="text-slate-300">⬍</span>;
    return sortConfig.direction === 'asc' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Applications</h1>
          <p className="text-sm text-slate-500 mt-1">Manage and track all your job applications.</p>
        </div>
        <button
          onClick={() => { setEditingApp(null); setFormData({}); setShowModal(true); }}
          className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Add Application
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by company or position..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-900"
            />
          </div>
          <div className="flex gap-2 sm:ml-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            >
              <option value="all">All Statuses</option>
              {statuses.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select
              value={employmentFilter}
              onChange={(e) => setEmploymentFilter(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            >
              <option value="all">All Types</option>
              {employmentTypes.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
            <select
              value={workFilter}
              onChange={(e) => setWorkFilter(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
            >
              <option value="all">All Arrangements</option>
              {workArrangements.map(w => <option key={w} value={w}>{w}</option>)}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
              <tr>
                {[
                  { key: 'companyName', label: 'Company' },
                  { key: 'position', label: 'Position' },
                  { key: 'location', label: 'Location' },
                  { key: 'employmentType', label: 'Type' },
                  { key: 'workArrangement', label: 'Arrangement' },
                  { key: 'applicationDate', label: 'Date' },
                  { key: 'status', label: 'Status' },
                ].map((col) => (
                  <th
                    key={col.key}
                    className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide cursor-pointer hover:bg-slate-100 flex items-center gap-1"
                    onClick={() => handleSort(col.key)}
                  >
                    {col.label}
                    <SortIcon key={col.key} />
                  </th>
                ))}
                <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paginatedApplications.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-slate-500">
                    No applications found. Click "Add Application" to get started.
                  </td>
                </tr>
              ) : (
                paginatedApplications.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600 uppercase">
                          {app.companyName.slice(0, 2)}
                        </div>
                        <span className="font-medium text-slate-900">{app.companyName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-slate-600">{app.position}</td>
                    <td className="px-4 py-4 text-slate-500">{app.location}</td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-700">
                        {app.employmentType}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-700">
                        {app.workArrangement}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-slate-500">{new Date(app.applicationDate).toLocaleDateString()}</td>
                    <td className="px-4 py-4"><StatusBadge status={app.status} /></td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleEdit(app)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(app.id)} className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50"><Trash2 className="w-4 h-4" /></button>
                        <button className="p-1.5 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100"><MoreHorizontal className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredApplications.length)} of {filteredApplications.length} results
            </p>
            <div className="flex gap-1">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 text-sm border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-900">{editingApp ? 'Edit Application' : 'New Application'}</h2>
              <button onClick={() => { setShowModal(false); setEditingApp(null); setFormData({}); }} className="text-slate-400 hover:text-slate-600">×</button>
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
                    onChange={(e) => setFormData({...formData, status: e.target.value as StatusType})}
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
                  onClick={() => { setShowModal(false); setEditingApp(null); setFormData({}); }}
                  className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800"
                >
                  {editingApp ? 'Save Changes' : 'Create Application'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Applications;
