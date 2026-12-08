'use client';

import useSWR, { mutate } from 'swr';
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
      
      return serverInterview;
    } catch (err) {
      throw err;
    }
  };

  const update = async (id: string, updates: Partial<Interview>) => {
    const interviews = data || [];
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
      if (!res.ok) throw new Error('Failed to update');
      const serverInterview = await res.json();
      
      await mutate(
        '/api/interviews',
        (current: Interview[] | undefined) => 
          current?.map(i => i.id === id ? serverInterview : i) ?? [],
        { revalidate: false }
      );
      
      return serverInterview;
    } catch (err) {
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
    } catch (err) {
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