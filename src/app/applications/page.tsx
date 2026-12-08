'use client';

import { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { useApplications } from '@/hooks/useApplications';
import { Badge } from '@/components/ui/Badge';
import { Edit2, Trash2, Plus } from 'lucide-react';

export default function ApplicationsPage() {
  const { applications, create, delete: remove, update } = useApplications();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ companyName: '', position: '', applicationDate: new Date().toISOString().split('T')[0] });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await create(formData as any);
    setIsModalOpen(false);
  };

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Applications</h1>
        <Button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" /> Add New
        </Button>
      </div>

      <div className="bg-card border rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-muted text-muted-foreground text-xs uppercase font-medium">
            <tr>
              <th className="px-6 py-3">Company</th>
              <th className="px-6 py-3">Position</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {applications.map((app) => (
              <tr key={app.id} className="hover:bg-accent/50 transition-colors">
                <td className="px-6 py-4 font-medium">{app.companyName}</td>
                <td className="px-6 py-4">{app.position}</td>
                <td className="px-6 py-4 text-sm text-muted-foreground">{app.applicationDate}</td>
                <td className="px-6 py-4">
                  <Badge variant={app.status === 'Applied' ? 'info' : app.status === 'Rejected' ? 'destructive' : 'default'}>
                    {app.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-right space-x-2">
                  <button className="p-1 hover:text-primary"><Edit2 className="w-4 h-4" /></button>
                  <button onClick={() => remove(app.id)} className="p-1 hover:text-destructive"><Trash2 className="w-4 h-4" /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Application">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Company Name" required value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} />
          <Input label="Position" required value={formData.position} onChange={(e) => setFormData({ ...formData, position: e.target.value })} />
          <Input label="Application Date" type="date" required value={formData.applicationDate} onChange={(e) => setFormData({ ...formData, applicationDate: e.target.value })} />
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save</Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
}