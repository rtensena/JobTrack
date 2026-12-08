'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function SettingsPage() {
  return (
    <DashboardLayout>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Account & Preferences</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Manage your Google account integration and application defaults.</p>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
}