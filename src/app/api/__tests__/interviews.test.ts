import { test, expect, vi } from 'vitest';
import { GET, POST } from '../interviews/route';
import { getServerSession } from 'next-auth';

vi.mock('@/lib/sheets', () => ({
  readInterviews: vi.fn(),
  writeInterview: vi.fn(),
}));

test('GET /api/interviews returns 200 with array', async () => {
  (getServerSession as any).mockResolvedValue({ user: { email: 'test@example.com' } });
  const { readInterviews } = await import('@/lib/sheets');
  (readInterviews as any).mockResolvedValue([{ id: 'i1', companyName: 'Test' }]);

  const res = await GET();
  expect(res.status).toBe(200);
  const data = await res.json();
  expect(data).toEqual([{ id: 'i1', companyName: 'Test' }]);
});

test('POST /api/interviews validates input', async () => {
  (getServerSession as any).mockResolvedValue({ user: { email: 'test@example.com' } });
  
  const req = new Request('http://localhost', {
    method: 'POST',
    body: JSON.stringify({ companyName: 'A', position: 'B' }), // Missing required fields
  });
  
  const res = await POST(req as any);
  expect(res.status).toBe(400);
});