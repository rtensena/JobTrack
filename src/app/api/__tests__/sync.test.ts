import { test, expect, vi, beforeEach, afterEach } from 'vitest';
import { GET } from '../sync/stream/route';
import * as syncServer from '@/lib/sync-server';

beforeEach(() => {
  vi.clearAllMocks();
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

test('SSE endpoint returns stream with correct headers', async () => {
  vi.spyOn(syncServer, 'startSyncPolling').mockImplementation(() => {});
  vi.spyOn(syncServer, 'addClient').mockImplementation(() => {});

  const res = await GET();
  expect(res.status).toBe(200);
  expect(res.headers.get('Content-Type')).toContain('text/event-stream');
  expect(res.headers.get('Cache-Control')).toContain('no-cache');
  expect(res.headers.get('Connection')).toBe('keep-alive');
});

test('startSyncPolling initializes and sets interval', async () => {
  const { startSyncPolling, stopSyncPolling, getLatestTimestamp } = await import('@/lib/sync-server');
  
  // Test initialization doesn't throw
  expect(() => startSyncPolling(100)).not.toThrow();
  
  // Fast-forward timer
  await vi.advanceTimersByTimeAsync(200);
  
  stopSyncPolling();
});