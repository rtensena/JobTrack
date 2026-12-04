import React, { useMemo } from 'react';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { initialApplications, Application } from '../data/mockData';

const COLORS = {
  primary: '#0369a1',
  emerald: '#10b981',
  indigo: '#6366f1',
  amber: '#f59e0b',
  rose: '#f43f5e',
  purple: '#8b5cf6',
  slate: '#64748b',
};

const statusColors: Record<string, string> = {
  'Wishlist': '#94a3b8',
  'Applied': '#3b82f6',
  'Under Review': '#8b5cf6',
  'Assessment': '#f59e0b',
  'Interview': '#6366f1',
  'Offered': '#10b981',
  'Rejected': '#f43f5e',
  'Withdrawn': '#a1a1aa',
};

const Analytics: React.FC = () => {
  const stats = useMemo(() => {
    const total = initialApplications.length;
    const interviewed = initialApplications.filter(a => a.status === 'Interview').length;
    const offered = initialApplications.filter(a => a.status === 'Offered').length;
    return {
      total,
      interviewed,
      offered,
      interviewRate: total > 0 ? Math.round((interviewed / total) * 100) : 0,
      offerRate: interviewed > 0 ? Math.round((offered / interviewed) * 100) : 0,
    };
  }, []);

  const monthlyData = useMemo(() => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    return months.map((month, i) => {
      const count = initialApplications.filter(app => {
        const appMonth = new Date(app.applicationDate).getMonth();
        return appMonth === i;
      }).length;
      return { month, applications: count };
    });
  }, []);

  const statusData = useMemo(() => {
    const counts: Record<string, number> = {};
    initialApplications.forEach(app => {
      counts[app.status] = (counts[app.status] || 0) + 1;
    });
    return Object.entries(counts).map(([status, count]) => ({
      status,
      count,
      fill: statusColors[status] || '#94a3b8',
    }));
  }, []);

  const categoryData = useMemo(() => {
    const counts: Record<string, number> = {};
    initialApplications.forEach(app => {
      counts[app.category] = (counts[app.category] || 0) + 1;
    });
    return Object.entries(counts).map(([category, count]) => ({ category, count }));
  }, []);

  const statCards = [
    { label: 'Total Applications', value: stats.total, color: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' },
    { label: 'Interview Conversion', value: `${stats.interviewRate}%`, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400' },
    { label: 'Offer Conversion', value: `${stats.offerRate}%`, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400' },
    { label: 'Applications This Month', value: monthlyData[new Date().getMonth()]?.applications || 0, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400' },
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="card shadow-lg p-3">
          <p className="text-sm font-medium text-[rgb(var(--text-primary))]">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm text-[rgb(var(--text-secondary))]" style={{ color: entry.color }}>
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[rgb(var(--text-primary))]">Analytics</h1>
        <p className="text-sm text-[rgb(var(--text-muted))] mt-1">Insights into your job search performance.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div key={card.label} className="card p-5">
            <p className="text-xs font-medium text-[rgb(var(--text-muted))] uppercase tracking-wide">{card.label}</p>
            <p className="text-3xl font-bold text-[rgb(var(--text-primary))] mt-1">{card.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Applications Over Time</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorApplications" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border-primary))" />
                <XAxis dataKey="month" stroke="rgb(var(--text-muted))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="rgb(var(--text-muted))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => v} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="applications"
                  stroke={COLORS.primary}
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorApplications)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Status Distribution</h3>
          <div className="h-64 flex flex-col">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="count"
                  nameKey="status"
                  label={({ status, percent }) => `${status} ${(percent * 100).toFixed(0)}%`}
                  labelLine={false}
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <Legend className="mt-4" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card p-6">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Monthly Applications</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border-primary))" />
                <XAxis type="number" stroke="rgb(var(--text-muted))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="month" stroke="rgb(var(--text-muted))" fontSize={12} tickLine={false} axisLine={false} width={60} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="applications" fill={COLORS.primary} radius={[0, 4, 4, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-sm font-semibold text-[rgb(var(--text-primary))] mb-4">Applications by Category</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border-primary))" />
                <XAxis type="number" stroke="rgb(var(--text-muted))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis type="category" dataKey="category" stroke="rgb(var(--text-muted))" fontSize={12} tickLine={false} axisLine={false} width={100} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="count" fill={COLORS.indigo} radius={[0, 4, 4, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
