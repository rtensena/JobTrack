import { test, expect, vi, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useApplications } from '../useApplications';

vi.mock('swr', () => ({
  default: vi.fn((key, fetcher, options) => ({
    data: options?.fallbackData ?? [],
    error: undefined,
    isLoading: false,
    mutate: vi.fn(),
  })),
  mutate: vi.fn(),
}));

beforeEach(() => {
  vi.clearAllMocks();
});

test('useApplications returns data and mutate functions', () => {
  const { result } = renderHook(() => useApplications());
  
  expect(result.current.applications).toBeDefined();
  expect(Array.isArray(result.current.applications)).toBe(true);
  expect(typeof result.current.create).toBe('function');
  expect(typeof result.current.update).toBe('function');
  expect(typeof result.current.delete).toBe('function');
  expect(typeof result.current.revalidate).toBe('function');
});