import { test, expect, vi } from 'vitest';
import { getSheetsClient } from '../sheets';

test('getSheetsClient returns authenticated sheets_v4.Sheets', async () => {
  vi.stubEnv('GOOGLE_CLIENT_ID', 'test-id');
  vi.stubEnv('GOOGLE_CLIENT_SECRET', 'test-secret');
  vi.stubEnv('SHEETS_OAUTH_REFRESH_TOKEN', 'test-token');
  const client = await getSheetsClient();
  expect(client).toBeDefined();
  expect(typeof client.spreadsheets.values.get).toBe('function');
});