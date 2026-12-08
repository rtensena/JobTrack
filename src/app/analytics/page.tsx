'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Analytics</h1>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Detailed analytics charts will appear here.</p>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}