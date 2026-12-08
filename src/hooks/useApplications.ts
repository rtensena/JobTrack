'use client';

import useSWR, { mutate } from 'swr';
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
      
      return serverApp;
    } catch (err) {
      // Rollback handled by rollbackOnError
      throw err;
    }
  };

  const update = async (id: string, updates: Partial<Application>) => {
    const apps = data || [];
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
      if (!res.ok) throw new Error('Failed to update');
      const serverApp = await res.json();
      
      await mutate(
        '/api/applications',
        (current: Application[] | undefined) => 
          current?.map(app => app.id === id ? serverApp : app) ?? [],
        { revalidate: false }
      );
      
      return serverApp;
    } catch (err) {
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
    } catch (err) {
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