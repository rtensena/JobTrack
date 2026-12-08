import { test, expect, vi } from 'vitest';
import { GET, POST } from '../applications/route';
import { getServerSession } from 'next-auth';

// Use the mock from vitest.setup.ts but override specific functions if needed
// Or just import them and use as any to mockResolvedValue

vi.mock('@/lib/sheets', () => ({
  readApplications: vi.fn(),
  writeApplication: vi.fn(),
}));

test('GET /api/applications returns 200 with array', async () => {
  (getServerSession as any).mockResolvedValue({ user: { email: 'test@example.com' } });
  const { readApplications } = await import('@/lib/sheets');
  (readApplications as any).mockResolvedValue([{ id: '1', companyName: 'Test' }]);

  const res = await GET();
  expect(res.status).toBe(200);
  const data = await res.json();
  expect(data).toEqual([{ id: '1', companyName: 'Test' }]);
});

test('POST /api/applications validates input', async () => {
  (getServerSession as any).mockResolvedValue({ user: { email: 'test@example.com' } });
  
  const req = new Request('http://localhost', {
    method: 'POST',
    body: JSON.stringify({ companyName: '', position: '' }), // Invalid
  });
  
  const res = await POST(req as any);
  expect(res.status).toBe(400);
});