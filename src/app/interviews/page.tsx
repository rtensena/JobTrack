'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useInterviews } from '@/hooks/useInterviews';
import { Badge } from '@/components/ui/Badge';

export default function InterviewsPage() {
  const { interviews } = useInterviews();

  return (
    <DashboardLayout>
      <div className="bg-card border rounded-lg overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-muted text-muted-foreground text-xs uppercase font-medium">
            <tr>
              <th className="px-6 py-3">Company</th>
              <th className="px-6 py-3">Stage</th>
              <th className="px-6 py-3">Date</th>
              <th className="px-6 py-3">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {interviews.map(interview => (
              <tr key={interview.id}>
                <td className="px-6 py-4 font-medium">{interview.companyName}</td>
                <td className="px-6 py-4">{interview.interviewStage}</td>
                <td className="px-6 py-4">{interview.date}</td>
                <td className="px-6 py-4">
                  <Badge variant={interview.result === 'Passed' ? 'success' : 'default'}>
                    {interview.result}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
}