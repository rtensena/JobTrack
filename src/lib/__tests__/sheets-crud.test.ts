import { test, expect, vi, beforeEach } from 'vitest';
import type { Application } from '@/types/sheets';

beforeEach(() => {
  vi.stubEnv('GOOGLE_CLIENT_ID', 'test-id');
  vi.stubEnv('GOOGLE_CLIENT_SECRET', 'test-secret');
  vi.stubEnv('SHEETS_OAUTH_REFRESH_TOKEN', 'test-token');
  vi.stubEnv('SHEETS_SPREADSHEET_ID', 'test-sheet-id');
});

// Stable mock client returned by google.sheets()
const mockClient: any = {
  spreadsheets: {
    values: {
      get: vi.fn(),
      append: vi.fn(),
      update: vi.fn(),
      clear: vi.fn(),
    },
  },
};

// Mock googleapis at the source
vi.mock('googleapis', async (importOriginal) => {
  const actual: any = await importOriginal();
  return {
    ...actual,
    google: {
      ...actual.google,
      auth: {
        ...actual.google.auth,
        OAuth2: vi.fn().mockImplementation(() => ({
          setCredentials: vi.fn(),
          getClient: vi.fn().mockResolvedValue({}),
        })),
      },
      sheets: vi.fn().mockImplementation(() => mockClient),
    },
  };
});

// Do NOT mock ../sheets — let real getSheetsClient run (it will use mocked googleapis)
vi.mock('../sheets', async (importOriginal) => {
  const actual: any = await importOriginal();
  return actual;
});

test('readApplications returns array of Application', async () => {
  const sheets = await import('../sheets');
  mockClient.spreadsheets.values.get.mockResolvedValueOnce({
    data: { values: [['ID', 'Nama Perusahaan', 'Posisi'], ['1', 'Company A', 'Role A']] },
  });

  const apps = await sheets.readApplications();
  expect(Array.isArray(apps)).toBe(true);
  expect((apps[0] as Application).id).toBe('1');
  expect((apps[0] as Application).companyName).toBe('Company A');
});

test('writeApplication appends row and returns new Application', async () => {
  const sheets = await import('../sheets');
  mockClient.spreadsheets.values.get.mockResolvedValueOnce({
    data: { values: [['ID', 'Nama Perusahaan', 'Posisi']] },
  });
  mockClient.spreadsheets.values.append.mockResolvedValueOnce({});

  const result = await sheets.writeApplication({ companyName: 'Company B', position: 'Role B' } as any);
  expect(result.id).toBeDefined();
  expect(result.companyName).toBe('Company B');
});