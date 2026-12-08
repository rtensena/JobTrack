import { google, sheets_v4 } from 'googleapis';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

let cachedClient: sheets_v4.Sheets | null = null;

/**
 * Initializes and returns an authenticated Google Sheets API client.
 * Uses OAuth2 refresh token for server-to-server authentication.
 * Throws a clear error if required env vars are missing.
 */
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

/**
 * Indonesian sheet header → internal key mapping.
 * Adjust to match the exact headers in your Google Sheet (from GolekKerjo.xlsx).
 */
export const SHEET_HEADER_MAP: Record<string, string> = {
  // Applications tab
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

  // Interviews tab
  'ID Lamaran': 'applicationId',
  'Tahap Interview': 'interviewStage',
  'Tanggal': 'date',
  'Waktu': 'time',
  'Lokasi/Link': 'locationOrLink',
  'Catatan Interview': 'notes',
  'Hasil': 'result',
};

export const SPREADSHEET_ID = process.env.SHEETS_SPREADSHEET_ID ?? '';

export const SHEET_NAMES = {
  APPLICATIONS: 'Applications',
  INTERVIEWS: 'Interviews',
} as const;