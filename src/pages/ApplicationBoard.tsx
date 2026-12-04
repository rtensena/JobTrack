import React, { useState } from 'react';
import { Plus, GripVertical, Trash2, Edit2, MoreHorizontal } from 'lucide-react';
import { StatusBadge, type StatusType } from '../components/StatusBadge';
import { initialApplications, Application } from '../data/mockData';

const statusOrder: StatusType[] = ['Wishlist', 'Applied', 'Under Review', 'Assessment', 'Interview', 'Offered', 'Rejected', 'Withdrawn'];

const statusLabels: Record<StatusType, string> = {
  'Wishlist': 'Wishlist',
  'Applied': 'Applied',
  'Under Review': 'Under Review',
  'Assessment': 'Assessment',
  'Interview': 'Interview',
  'Offered': 'Offered',
  'Rejected': 'Rejected',
  'Withdrawn': 'Withdrawn',
};

interface KanbanColumnProps {
  status: StatusType;
  applications: Application[];
  onAdd: (app: Application) => void;
  onEdit: (app: Application) => void;
  onDelete: (id: string) => void;
  onMove: (appId: string, newStatus: StatusType) => void;
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ status, applications, onAdd, onEdit, onDelete, onMove }) => {
  const [isDraggingOver, setIsDraggingOver] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState<Partial<Application>>({});

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(false);
    const appId = e.dataTransfer.getData('text/plain');
    if (appId) {
      onMove(appId, status);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => setIsDraggingOver(false);

  const handleAddClick = () => {
    setFormData({ status, applicationDate: new Date().toISOString().split('T')[0] });
    setShowModal(true);
  };

  const handleSubmit = () => {
    if (!formData.companyName || !formData.position) return;
    const newApp: Application = {
      id: Date.now().toString(),
      companyName: formData.companyName,
      position: formData.position,
      category: formData.category || '',
      employmentType: formData.employmentType || 'Full-time',
      workArrangement: formData.workArrangement || 'Remote',
      location: formData.location || '',
      applicationDate: formData.applicationDate || new Date().toISOString().split('T')[0],
      status: formData.status || status,
      notes: formData.notes || '',
    };
    onAdd(newApp);
    setShowModal(false);
    setFormData({});
  };

  return (
    <div
      className={`flex-shrink-0 w-72 bg-slate-50 rounded-xl border ${isDraggingOver ? 'border-sky-300 bg-sky-50' : 'border-slate-200'} flex flex-col h-[calc(100vh-200px)] overflow-y-auto transition-colors`}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <div className="p-4 flex items-center justify-between border-b border-slate-200 bg-white/50 sticky top-0 rounded-t-xl">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wide flex items-center gap-2">
          {statusLabels[status]}
          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-xs flex items-center justify-center font-medium">
            {applications.length}
          </span>
        </h3>
        <button
          onClick={handleAddClick}
          className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      <div className="p-3 space-y-3 flex-1 overflow-y-auto">
        {applications.length === 0 ? (
          <div className="text-center py-8 text-slate-400 text-sm">
            No applications
          </div>
        ) : (
          applications.map((app) => (
            <div
              key={app.id}
              draggable
              onDragStart={(e) => e.dataTransfer.setData('text/plain', app.id)}
              className="bg-white border border-slate-200 rounded-lg p-3 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600 uppercase flex-shrink-0">
                  {app.companyName.slice(0, 2)}
                </div>
                <div className="flex gap-0.5">
                  <button onClick={() => onEdit(app)} className="p-1 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100"><Edit2 className="w-3.5 h-3.5" /></button>
                  <button onClick={() => onDelete(app.id)} className="p-1 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50"><Trash2 className="w-3.5 h-3.5" /></button>
                  <button className="p-1 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100"><MoreHorizontal className="w-3.5 h-3.5" /></button>
                </div>
              </div>
              <p className="font-medium text-slate-900 text-sm mb-1">{app.companyName}</p>
              <p className="text-xs text-slate-500 mb-2">{app.position}</p>
              <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                <span className="flex items-center gap-1">
                  {app.workArrangement === 'Remote' ? '🌐' : app.workArrangement === 'Hybrid' ? '🏢' : '🏠'}
                  {app.workArrangement}
                </span>
                <span>{app.employmentType}</span>
              </div>
              <p className="text-xs text-slate-400">{new Date(app.applicationDate).toLocaleDateString()}</p>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-900">Add to {statusLabels[status]}</h2>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">×</button>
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
                  <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
                  <input
                    type="text"
                    value={formData.location || ''}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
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
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                    <option value="Freelance">Freelance</option>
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
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="On-site">On-site</option>
                  </select>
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
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800"
                >
                  Add Application
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ApplicationBoard: React.FC = () => {
  const [applications, setApplications] = useState<Application[]>(initialApplications);

  const handleAdd = (newApp: Omit<Application, 'id'>) => {
    const app: Application = {
      ...newApp,
      id: Date.now().toString()
    };
    setApplications(prev => [...prev, app]);
  };

  const handleEdit = (app: Application) => {
    console.log('Edit application', app);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this application?')) {
      setApplications(prev => prev.filter(a => a.id !== id));
    }
  };

  const handleMove = (appId: string, newStatus: StatusType) => {
    setApplications(prev => prev.map(app =>
      app.id === appId ? { ...app, status: newStatus } : app
    ));
  };

  return (
    <div className="h-[calc(100vh-80px)] overflow-hidden">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Application Board</h1>
        <p className="text-sm text-[rgb(var(--text-muted))] mt-1">Drag and drop applications between stages.</p>
      </div>

      <div className="flex gap-4 h-[calc(100vh-160px)] overflow-x-auto pb-4">
        {statusOrder.map((status) => {
          const columnApps = applications.filter(app => app.status === status);
          return (
            <KanbanColumn
              key={status}
              status={status}
              applications={columnApps}
              onAdd={handleAdd}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onMove={handleMove}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ApplicationBoard;
