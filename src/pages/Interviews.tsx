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
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Interviews</h1>
          <p className="text-sm text-slate-500 mt-1">Schedule and manage your interview pipeline.</p>
        </div>
        <button
          onClick={handleAddClick}
          className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors shadow-sm flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Schedule Interview
        </button>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'all' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('upcoming')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'upcoming' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setFilter('past')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filter === 'past' ? 'bg-slate-100 text-slate-700' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            Past
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50">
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
                  <th key={col.key} className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">
                    {col.label}
                  </th>
                ))}
                <th className="px-4 py-3 text-xs font-medium text-slate-500 uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInterviews.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-slate-500">
                    {filter === 'upcoming' ? 'No upcoming interviews scheduled.' : 'No past interviews recorded.'}
                  </td>
                </tr>
              ) : (
                filteredInterviews.map((interview) => (
                  <tr key={interview.id} className="hover:bg-slate-50">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        <span>{new Date(interview.date).toLocaleDateString()}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span>{interview.time}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600 uppercase">
                          {interview.companyName.slice(0, 2)}
                        </div>
                        <span className="font-medium text-slate-900">{interview.companyName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-slate-600">{interview.position}</td>
                    <td className="px-4 py-4 text-slate-500">{interview.interviewStage}</td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-slate-400" />
                        <span className="truncate max-w-xs">{interview.locationOrLink}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                        interview.result === 'Scheduled' ? 'bg-blue-50 text-blue-700' :
                        interview.result === 'Passed' ? 'bg-emerald-50 text-emerald-700' :
                        interview.result === 'Failed' ? 'bg-rose-50 text-rose-700' :
                        'bg-amber-50 text-amber-700'
                      }`}>
                        {interview.result}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleEdit(interview)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded hover:bg-slate-100"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(interview.id)} className="p-1.5 text-slate-400 hover:text-rose-600 rounded hover:bg-rose-50"><Trash2 className="w-4 h-4" /></button>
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
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-900">{editingInterview ? 'Edit Interview' : 'Schedule Interview'}</h2>
              <button onClick={() => { setShowModal(false); setEditingInterview(null); setFormData({}); }} className="text-slate-400 hover:text-slate-600">×</button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Company *</label>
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
                  <label className="block text-xs font-medium text-slate-700 mb-1">Interview Stage</label>
                  <input
                    type="text"
                    value={formData.interviewStage || ''}
                    onChange={(e) => setFormData({...formData, interviewStage: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                    placeholder="e.g., Technical Round, System Design, Behavioral"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Date *</label>
                  <input
                    type="date"
                    value={formData.date || ''}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Time *</label>
                  <input
                    type="time"
                    value={formData.time || ''}
                    onChange={(e) => setFormData({...formData, time: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Location / Meeting Link *</label>
                  <input
                    type="text"
                    value={formData.locationOrLink || ''}
                    onChange={(e) => setFormData({...formData, locationOrLink: e.target.value})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                    required
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">Result</label>
                  <select
                    value={formData.result || 'Scheduled'}
                    onChange={(e) => setFormData({...formData, result: e.target.value as Interview['result']})}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-slate-900/10"
                  >
                    <option value="Scheduled">Scheduled</option>
                    <option value="Passed">Passed</option>
                    <option value="Failed">Failed</option>
                    <option value="Rescheduled">Rescheduled</option>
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
                  onClick={() => { setShowModal(false); setEditingInterview(null); setFormData({}); }}
                  className="px-4 py-2 text-sm font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 text-sm font-medium text-white bg-slate-900 rounded-lg hover:bg-slate-800"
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
