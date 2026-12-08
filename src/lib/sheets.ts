import { google, sheets_v4 } from 'googleapis';
import { Application, Interview } from '@/types/sheets';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

let cachedClient: sheets_v4.Sheets | null = null;

export async function getSheetsClient(): Promise<sheets_v4.Sheets> {
  if (cachedClient) return cachedClient;

  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const refreshToken = process.env.SHEETS_OAUTH_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error(
      'Missing Google Sheets credentials. Set GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, and SHEETS_OAUTH_REFRESH_TOKEN in environment.'
    );
  }

  const oauth2Client = new google.auth.OAuth2(clientId, clientSecret);
  oauth2Client.setCredentials({ refresh_token: refreshToken });

  cachedClient = google.sheets({ version: 'v4', auth: oauth2Client });
  return cachedClient;
}

export const SHEET_HEADER_MAP: Record<string, string> = {
  'ID': 'id',
  'Nama Perusahaan': 'companyName',
  'Posisi': 'position',
  'Kategori': 'category',
  'Jenis Pekerjaan': 'employmentType',
  'Sistem Kerja': 'workArrangement',
  'Lokasi': 'location',
  'Rentang Gaji': 'salaryRange',
  'Tanggal Lamaran': 'applicationDate',
  'Status': 'status',
  'Contact Person': 'contactPerson',
  'Email Contact': 'contactEmail',
  'Catatan': 'notes',
  'Terakhir Diperbarui': 'updatedAt',
};

export const INTERVIEW_HEADER_MAP: Record<string, string> = {
  'ID': 'id',
  'ID Lamaran': 'applicationId',
  'Nama Perusahaan': 'companyName',
  'Posisi': 'position',
  'Tahap Interview': 'interviewStage',
  'Tanggal': 'date',
  'Waktu': 'time',
  'Lokasi/Link': 'locationOrLink',
  'Catatan Interview': 'notes',
  'Hasil': 'result',
  'Terakhir Diperbarui': 'updatedAt',
};

export const SPREADSHEET_ID = process.env.SHEETS_SPREADSHEET_ID ?? '';

export const SHEET_NAMES = {
  APPLICATIONS: 'Applications',
  INTERVIEWS: 'Interviews',
} as const;

// Helper to map sheet rows to objects
function rowsToObjects<T>(rows: any[][], headerMap: Record<string, string>): T[] {
  if (!rows || rows.length < 2) return [];
  const headers = rows[0];
  return rows.slice(1).map(row => {
    const obj: any = {};
    headers.forEach((header, index) => {
      const key = headerMap[header];
      if (key) {
        obj[key] = row[index] !== undefined ? row[index] : '';
      }
    });
    return obj as T;
  });
}

function objectToRow(obj: any, headers: string[], headerMap: Record<string, string>): any[] {
  return headers.map(header => {
    const key = headerMap[header];
    return key && obj[key] !== undefined ? obj[key] : '';
  });
}

// Applications CRUD
export async function readApplications(): Promise<Application[]> {
  const sheets = await getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.APPLICATIONS}!A1:Z`,
  });
  const rows = res.data.values;
  if (!rows || rows.length === 0) return [];
  return rowsToObjects<Application>(rows, SHEET_HEADER_MAP);
}

export async function writeApplication(app: Omit<Application, 'id'> & { id?: string }): Promise<Application> {
  const sheets = await getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.APPLICATIONS}!A1:Z1`,
  });
  const headers = res.data.values?.[0] || Object.keys(SHEET_HEADER_MAP);
  const id = app.id || Math.random().toString(36).substring(2, 9);
  const now = new Date().toISOString();
  const newApp = { ...app, id, updatedAt: now };
  const row = objectToRow(newApp, headers, SHEET_HEADER_MAP);

  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.APPLICATIONS}!A1`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [row] },
  });

  return newApp as Application;
}

export async function updateApplication(id: string, updates: Partial<Application>): Promise<Application | null> {
  const apps = await readApplications();
  const index = apps.findIndex(a => a.id === id);
  if (index === -1) return null;

  const now = new Date().toISOString();
  const updated = { ...apps[index], ...updates, updatedAt: now };
  const sheets = await getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.APPLICATIONS}!A1:Z1`,
  });
  const headers = res.data.values?.[0] || Object.keys(SHEET_HEADER_MAP);
  const row = objectToRow(updated, headers, SHEET_HEADER_MAP);

  // Row index in sheet is index + 2 (1-based + header row)
  const rowNum = index + 2;
  await sheets.spreadsheets.values.update({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.APPLICATIONS}!A${rowNum}:Z${rowNum}`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [row] },
  });

  return updated;
}

export async function deleteApplication(id: string): Promise<boolean> {
  // Clearing row or deleting via batchUpdate. For simplicity in sheets, we can clear the row or update empty,
  // or use batchClear. Let's find row index and clear values.
  const sheets = await getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.APPLICATIONS}!A1:Z`,
  });
  const rows = res.data.values;
  if (!rows || rows.length < 2) return false;

  const index = rows.slice(1).findIndex(row => row[0] === id);
  if (index === -1) return false;

  const rowNum = index + 2;
  await sheets.spreadsheets.values.clear({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.APPLICATIONS}!A${rowNum}:Z${rowNum}`,
  });

  return true;
}

// Interviews CRUD
export async function readInterviews(): Promise<Interview[]> {
  const sheets = await getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.INTERVIEWS}!A1:Z`,
  });
  const rows = res.data.values;
  if (!rows || rows.length === 0) return [];
  return rowsToObjects<Interview>(rows, INTERVIEW_HEADER_MAP);
}

export async function writeInterview(interview: Omit<Interview, 'id'> & { id?: string }): Promise<Interview> {
  const sheets = await getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.INTERVIEWS}!A1:Z1`,
  });
  const headers = res.data.values?.[0] || Object.keys(INTERVIEW_HEADER_MAP);
  const id = interview.id || Math.random().toString(36).substring(2, 9);
  const now = new Date().toISOString();
  const newInterview = { ...interview, id, updatedAt: now };
  const row = objectToRow(newInterview, headers, INTERVIEW_HEADER_MAP);

  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.INTERVIEWS}!A1`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [row] },
  });

  return newInterview as Interview;
}

export async function updateInterview(id: string, updates: Partial<Interview>): Promise<Interview | null> {
  const interviews = await readInterviews();
  const index = interviews.findIndex(i => i.id === id);
  if (index === -1) return null;

  const now = new Date().toISOString();
  const updated = { ...interviews[index], ...updates, updatedAt: now };
  const sheets = await getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.INTERVIEWS}!A1:Z1`,
  });
  const headers = res.data.values?.[0] || Object.keys(INTERVIEW_HEADER_MAP);
  const row = objectToRow(updated, headers, INTERVIEW_HEADER_MAP);

  const rowNum = index + 2;
  await sheets.spreadsheets.values.update({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.INTERVIEWS}!A${rowNum}:Z${rowNum}`,
    valueInputOption: 'USER_ENTERED',
    requestBody: { values: [row] },
  });

  return updated;
}

export async function deleteInterview(id: string): Promise<boolean> {
  const sheets = await getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.INTERVIEWS}!A1:Z`,
  });
  const rows = res.data.values;
  if (!rows || rows.length < 2) return false;

  const index = rows.slice(1).findIndex(row => row[0] === id);
  if (index === -1) return false;

  const rowNum = index + 2;
  await sheets.spreadsheets.values.clear({
    spreadsheetId: SPREADSHEET_ID,
    range: `${SHEET_NAMES.INTERVIEWS}!A${rowNum}:Z${rowNum}`,
  });

  return true;
}
