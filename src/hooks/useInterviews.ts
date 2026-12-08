'use client';

import useSWR, { mutate } from 'swr';
import { toast } from 'sonner';
import type { Interview } from '@/types/sheets';

const fetcher = (url: string) => fetch(url).then(res => res.json());

export function useInterviews() {
  const { data, error, isLoading, mutate: revalidate } = useSWR<Interview[]>('/api/interviews', fetcher, {
    revalidateOnFocus: false,
    dedupingInterval: 5000,
  });

  const create = async (newInterview: Omit<Interview, 'id'>) => {
    const optimisticInterview: Interview = { ...newInterview, id: `temp-${Date.now()}` } as Interview;
    
    await mutate(
      '/api/interviews',
      (current: Interview[] | undefined) => current ? [...current, optimisticInterview] : [optimisticInterview],
      { populateCache: false, revalidate: true, rollbackOnError: true }
    );

    try {
      const res = await fetch('/api/interviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newInterview),
      });
      if (!res.ok) throw new Error('Failed to create');
      const serverInterview = await res.json();
      
      await mutate(
        '/api/interviews',
        (current: Interview[] | undefined) => 
          current?.map(i => i.id === optimisticInterview.id ? serverInterview : i) ?? [serverInterview],
        { revalidate: false }
      );
      
      toast.success('Interview added');
      return serverInterview;
    } catch (err) {
      toast.error('Failed to add interview');
      throw err;
    }
  };

  const update = async (id: string, updates: Partial<Interview>) => {
    const interviews = data || [];
    const currentInterview = interviews.find(i => i.id === id);
    const clientUpdatedAt = currentInterview?.updatedAt;
    const optimisticInterviews = interviews.map(i => i.id === id ? { ...i, ...updates } : i);
    
    await mutate(
      '/api/interviews',
      optimisticInterviews,
      { populateCache: false, revalidate: true, rollbackOnError: true }
    );

    try {
      const res = await fetch(`/api/interviews/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      });
      if (!res.ok) {
        if (res.status === 409) {
          toast.warning('Data changed by another user, refreshed');
          await mutate('/api/interviews', undefined, { revalidate: true });
          return;
        }
        throw new Error('Failed to update');
      }
      const serverInterview = await res.json();
      
      if (clientUpdatedAt && serverInterview.updatedAt && clientUpdatedAt !== serverInterview.updatedAt) {
        toast.warning('Data changed by another user, refreshed');
        await mutate('/api/interviews', undefined, { revalidate: true });
        return serverInterview;
      }
      
      await mutate(
        '/api/interviews',
        (current: Interview[] | undefined) => 
          current?.map(i => i.id === id ? serverInterview : i) ?? [],
        { revalidate: false }
      );
      
      toast.success('Interview updated');
      return serverInterview;
    } catch (err) {
      toast.error('Failed to update interview');
      throw err;
    }
  };

  const remove = async (id: string) => {
    const interviews = data || [];
    const optimisticInterviews = interviews.filter(i => i.id !== id);
    
    await mutate(
      '/api/interviews',
      optimisticInterviews,
      { populateCache: false, revalidate: true, rollbackOnError: true }
    );

    try {
      const res = await fetch(`/api/interviews/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      
      await mutate(
        '/api/interviews',
        (current: Interview[] | undefined) => current?.filter(i => i.id !== id) ?? [],
        { revalidate: false }
      );
      
      toast.success('Interview deleted');
    } catch (err) {
      toast.error('Failed to delete interview');
      throw err;
    }
  };

  return {
    interviews: data ?? [],
    isLoading,
    isError: !!error,
    error,
    create,
    update,
    delete: remove,
    revalidate,
  };
}