'use client';

import useSWR, { mutate } from 'swr';
import { toast } from 'sonner';
import type { Application } from '@/types/sheets';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export function useApplications() {
  const { data, error, isLoading, mutate: revalidate } = useSWR<Application[]>('/api/applications', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 5000,
  });

  const create = async (newApp: Omit<Application, 'id'>) => {
    const optimisticApp: Application = { ...newApp, id: `temp-${Date.now()}` } as Application;
    
    // Optimistic update
    await mutate(
      '/api/applications',
      (current: Application[] | undefined) => current ? [...current, optimisticApp] : [optimisticApp],
      {
        populateCache: false,
        revalidate: true,
        rollbackOnError: true,
      }
    );

    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newApp),
      });
      if (!res.ok) throw new Error('Failed to create');
      const serverApp = await res.json();
      
      // Replace optimistic with server response
      await mutate(
        '/api/applications',
        (current: Application[] | undefined) => 
          current?.map(app => app.id === optimisticApp.id ? serverApp : app) ?? [serverApp],
        { revalidate: false }
      );
      
      toast.success('Application added');
      return serverApp;
    } catch (err) {
      toast.error('Failed to add application');
      throw err;
    }
  };

  const update = async (id: string, updates: Partial<Application>) => {
    const apps = data || [];
    const currentApp = apps.find(app => app.id === id);
    const clientUpdatedAt = currentApp?.updatedAt;
    const optimisticApps = apps.map(app => app.id === id ? { ...app, ...updates } : app);
    
    await mutate(
      '/api/applications',
      optimisticApps,
      { populateCache: false, revalidate: true, rollbackOnError: true }
    );

    try {
      const res = await fetch(`/api/applications/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (!res.ok) {
        if (res.status === 409) {
          toast.warning('Data changed by another user, refreshed');
          await mutate('/api/applications', undefined, { revalidate: true });
          return;
        }
        throw new Error('Failed to update');
      }
      const serverApp = await res.json();
      
      // Conflict detection: if server's updatedAt differs from what we had
      if (clientUpdatedAt && serverApp.updatedAt && clientUpdatedAt !== serverApp.updatedAt) {
        toast.warning('Data changed by another user, refreshed');
        await mutate('/api/applications', undefined, { revalidate: true });
        return serverApp;
      }
      
      await mutate(
        '/api/applications',
        (current: Application[] | undefined) => 
          current?.map(app => app.id === id ? serverApp : app) ?? [],
        { revalidate: false }
      );
      
      toast.success('Application updated');
      return serverApp;
    } catch (err) {
      toast.error('Failed to update application');
      throw err;
    }
  };

  const remove = async (id: string) => {
    const apps = data || [];
    const optimisticApps = apps.filter(app => app.id !== id);
    
    await mutate(
      '/api/applications',
      optimisticApps,
      { populateCache: false, revalidate: true, rollbackOnError: true }
    );

    try {
      const res = await fetch(`/api/applications/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      
      await mutate(
        '/api/applications',
        (current: Application[] | undefined) => current?.filter(app => app.id !== id) ?? [],
        { revalidate: false }
      );
      
      toast.success('Application deleted');
    } catch (err) {
      toast.error('Failed to delete application');
      throw err;
    }
  };

  return {
    applications: data ?? [],
    isLoading,
    isError: !!error,
    error,
    create,
    update,
    delete: remove,
    revalidate,
  };
}