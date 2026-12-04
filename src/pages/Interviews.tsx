import React, { useState, useMemo } from 'react';
import { Calendar, Clock, MapPin, MessageSquare, CheckCircle, XCircle, Plus, ChevronDown, Trash2, Edit2 } from 'lucide-react';
import { initialInterviews, Interview } from '../data/mockData';

const Interviews: React.FC = () => {
  const [interviews, setInterviews] = useState<Interview[]>(initialInterviews);
  const [filter, setFilter] = useState<'upcoming' | 'past' | 'all'>('upcoming');
  const [showModal, setShowModal] = useState(false);
  const [editingInterview, setEditingInterview] = useState<Interview | null>(null);
  const [formData, setFormData] = useState<Partial<Interview>>({});

  const now = new Date();

  const filteredInterviews = useMemo(() => {
    let result = [...interviews];
    if (filter === 'upcoming') {
      result = result.filter(i => new Date(`${i.date}T${i.time}`) >= now);
    } else if (filter === 'past') {
      result = result.filter(i => new Date(`${i.date}T${i.time}`) < now);
    }
    return result.sort((a, b) =>
      new Date(`${a.date}T${a.time}`).getTime() - new Date(`${b.date}T${b.time}`).getTime()
    );
  }, [interviews, filter]);

  const handleAddClick = () => {
    setEditingInterview(null);
    setFormData({
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
      result: 'Scheduled'
    });
    setShowModal(true);
  };

  const handleEdit = (interview: Interview) => {
    setEditingInterview(interview);
    setFormData(interview);
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Delete this interview?')) {
      setInterviews(prev => prev.filter(i => i.id !== id));
    }
  };

  const handleSubmit = () => {
    if (editingInterview) {
      setInterviews(prev => prev.map(i => i.id === editingInterview.id ? { ...i, ...formData } as Interview : i));
    } else {
      const newInterview: Interview = {
        id: Date.now().toString(),
        ...formData
      } as Interview;
      setInterviews(prev => [...prev, newInterview]);
    }
    setShowModal(false);
    setEditingInterview(null);
    setFormData({});
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Interviews</h1>
          <p className="text-sm text-[rgb(var(--text-muted))] mt-1">Schedule and manage your interview pipeline.</p>
        </div>
        <button
          onClick={handleAddClick}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Schedule Interview
        </button>
      </div>

      <div className="card">
        <div className="p-4 border-b border-[rgb(var(--border-primary))] flex flex-wrap gap-2">
          {(['all', 'upcoming', 'past'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-[rgb(var(--bg-tertiary))] text-[rgb(var(--text-primary))]'
                  : 'text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))]'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                {[
                  { key: 'date', label: 'Date' },
                  { key: 'time', label: 'Time' },
                  { key: 'companyName', label: 'Company' },
                  { key: 'position', label: 'Position' },
                  { key: 'interviewStage', label: 'Stage' },
                  { key: 'locationOrLink', label: 'Location / Link' },
                  { key: 'result', label: 'Result' },
                ].map((col) => (
                  <th key={col.key}>
                    {col.label}
                  </th>
                ))}
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[rgb(var(--border-primary))]">
              {filteredInterviews.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-[rgb(var(--text-muted))]">
                    {filter === 'upcoming' ? 'No upcoming interviews scheduled.' : 'No past interviews recorded.'}
                  </td>
                </tr>
              ) : (
                filteredInterviews.map((interview) => (
                  <tr key={interview.id}>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-[rgb(var(--text-primary))]">
                        <Calendar className="w-4 h-4 text-[rgb(var(--text-muted))]" />
                        <span>{new Date(interview.date).toLocaleDateString()}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-[rgb(var(--text-primary))]">
                        <Clock className="w-4 h-4 text-[rgb(var(--text-muted))]" />
                        <span>{interview.time}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[rgb(var(--bg-tertiary))] flex items-center justify-center text-xs font-bold text-[rgb(var(--text-muted))] uppercase">
                          {interview.companyName.slice(0, 2)}
                        </div>
                        <span className="font-medium text-[rgb(var(--text-primary))]">{interview.companyName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-[rgb(var(--text-secondary))]">{interview.position}</td>
                    <td className="px-4 py-4 text-[rgb(var(--text-muted))]">{interview.interviewStage}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-[rgb(var(--text-secondary))]">
                        <MapPin className="w-4 h-4 text-[rgb(var(--text-muted))]" />
                        <span className="truncate max-w-xs">{interview.locationOrLink}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        interview.result === 'Scheduled' ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' :
                        interview.result === 'Passed' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' :
                        interview.result === 'Failed' ? 'bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300' :
                        'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                      }`}>
                        {interview.result}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => handleEdit(interview)} className="btn-icon"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(interview.id)} className="btn-icon text-rose-500 hover:bg-rose-500/10"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4">
          <div className="card rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-[rgb(var(--border-primary))] flex justify-between items-center">
              <h2 className="text-lg font-semibold text-[rgb(var(--text-primary))]">{editingInterview ? 'Edit Interview' : 'Schedule Interview'}</h2>
              <button onClick={() => { setShowModal(false); setEditingInterview(null); setFormData({}); }} className="text-[rgb(var(--text-muted))] hover:text-[rgb(var(--text-primary))]">×</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Company *</label>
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
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Interview Stage</label>
                  <input
                    type="text"
                    value={formData.interviewStage || ''}
                    onChange={(e) => setFormData({...formData, interviewStage: e.target.value})}
                    className="input"
                    placeholder="e.g., Technical Round, System Design"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Date *</label>
                  <input
                    type="date"
                    value={formData.date || ''}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="input"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Time *</label>
                  <input
                    type="time"
                    value={formData.time || ''}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="input"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Location / Meeting Link *</label>
                  <input
                    type="text"
                    value={formData.locationOrLink || ''}
                    onChange={(e) => setFormData({...formData, locationOrLink: e.target.value})}
                    className="input"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-[rgb(var(--text-secondary))] mb-1">Result</label>
                  <select
                    value={formData.result || 'Scheduled'}
                    onChange={(e) => setFormData({...formData, result: e.target.value as Interview['result']})}
                    className="input"
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Passed">Passed</option>
                    <option value="Failed">Failed</option>
                    <option value="Rescheduled">Rescheduled</option>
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
                  onClick={() => { setShowModal(false); setEditingInterview(null); setFormData({}); }}
                  className="btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="btn-primary"
                >
                  {editingInterview ? 'Save Changes' : 'Schedule Interview'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Interviews;
