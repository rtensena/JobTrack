'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useApplications } from '@/hooks/useApplications';
import { Card, CardHeader, CardTitle } from '@/components/ui/Card';

const STATUSES = ['Wishlist', 'Applied', 'Under Review', 'Interview', 'Offered'];

export default function BoardPage() {
  const { applications } = useApplications();

  return (
    <DashboardLayout>
      <div className="flex gap-6 overflow-x-auto pb-4 h-full">
        {STATUSES.map(status => (
          <div key={status} className="w-80 flex-shrink-0 flex flex-col gap-4">
            <h2 className="font-semibold text-lg border-b pb-2 px-2">{status}</h2>
            <div className="flex flex-col gap-3">
              {applications.filter(a => a.status === status).map(app => (
                <Card key={app.id} className="p-4 hover:shadow-md transition-shadow">
                  <div className="font-bold">{app.companyName}</div>
                  <div className="text-sm text-muted-foreground">{app.position}</div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}