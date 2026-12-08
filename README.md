# JobTrack

Track your job applications and interviews with Google Sheets as the backend.

## Features

- **Next.js 14 App Router** — Server components, API routes, middleware
- **Google Sheets as Database** — 2-way sync via Sheets API v4
- **NextAuth.js v5** — Google OAuth with token refresh
- **SWR** — Client-side caching + optimistic updates
- **Real-time Sync** — SSE with polling fallback
- **Bilingual UI** — English / Indonesian
- **Senior Analyst Dashboard** — Funnel, velocity, channel efficiency, trends, outcomes

## Tech Stack

- Next.js 14, TypeScript, Tailwind CSS
- NextAuth.js v5 (beta), googleapis
- SWR, Recharts, Lucide React, Zod

## Getting Started

### Prerequisites

- Node.js 18+
- Google Cloud project with Sheets API enabled
- Google OAuth credentials

### Local Development

```bash
# Clone and install
git clone <repo>
cd jobtrack
npm install

# Copy environment template
cp .env.example .env.local

# Fill in your credentials in .env.local
# - GOOGLE_CLIENT_ID
# - GOOGLE_CLIENT_SECRET  
# - SHEETS_OAUTH_REFRESH_TOKEN
# - NEXTAUTH_SECRET (generate: openssl rand -base64 32)
# - NEXTAUTH_URL=http://localhost:3000
# - SHEETS_SPREADSHEET_ID

# Run dev server
npm run dev
```

Visit http://localhost:3000 — redirects to `/dashboard` after sign-in.

### Google OAuth Setup

1. **Google Cloud Console** → APIs & Services → Enable **Google Sheets API**
2. **OAuth consent screen** → External → Add test users
3. **Credentials** → Create OAuth Client ID → Web application
   - Authorized redirect URIs:
     - `http://localhost:3000/api/auth/callback/google` (dev)
     - `https://your-app.vercel.app/api/auth/callback/google` (prod)
4. Copy Client ID / Secret to `.env.local`

### Generate Sheets Refresh Token

Option A: OAuth Playground
1. Open https://developers.google.com/oauthplayground
2. Settings (gear) → Use your own OAuth credentials
3. Select scope: `https://www.googleapis.com/auth/spreadsheets`
4. Authorize → Exchange code → Copy `refresh_token`

Option B: Script (one-time)
```bash
# Run locally after setting CLIENT_ID/SECRET in .env.local
node scripts/get-refresh-token.js
```

### Spreadsheet Setup

1. Create a Google Sheet named "JobTrack" (or use `GolekKerjo.xlsx` as template)
2. Two tabs required: **Applications**, **Interviews**
3. Headers (row 1) must match Indonesian labels:
   - Applications: `ID`, `Nama Perusahaan`, `Posisi`, `Kategori`, `Jenis Pekerjaan`, `Sistem Kerja`, `Lokasi`, `Rentang Gaji`, `Tanggal Lamaran`, `Status`, `Contact Person`, `Email Contact`, `Catatan`
   - Interviews: `ID`, `ID Lamaran`, `Nama Perusahaan`, `Posisi`, `Tahap Interview`, `Tanggal`, `Waktu`, `Lokasi/Link`, `Catatan Interview`, `Hasil`
4. Copy Spreadsheet ID from URL → `SHEETS_SPREADSHEET_ID`

## Deploy to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Ready for deploy"
git push origin main
```

### 2. Import in Vercel

1. Go to https://vercel.com/new
2. Import your GitHub repo
3. Framework: Next.js (auto-detected)
4. **Environment Variables** → Add all from `.env.example`:
   - `GOOGLE_CLIENT_ID`
   - `GOOGLE_CLIENT_SECRET`
   - `SHEETS_OAUTH_REFRESH_TOKEN`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL` → `https://your-app.vercel.app`
   - `SHEETS_SPREADSHEET_ID`
5. Deploy

### 3. Update OAuth Redirect URI

After first deploy, copy your Vercel URL and add to Google Cloud Console:
- `https://your-app.vercel.app/api/auth/callback/google`

Redeploy if needed.

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── applications/          # CRUD for applications
│   │   ├── interviews/            # CRUD for interviews
│   │   ├── auth/[...nextauth]/    # NextAuth route
│   │   ├── sync/stream/           # SSE real-time sync
│   │   └── cron/keep-alive/       # Vercel cron (optional)
│   ├── dashboard/                 # Senior Analyst Dashboard
│   ├── applications/              # Table + Modal CRUD
│   ├── board/                     # Kanban by status
│   ├── interviews/                # List + Calendar
│   ├── analytics/                 # Charts
│   ├── settings/                  # Account & sync
│   └── auth/signin/               # Custom sign-in page
├── components/
│   ├── layout/                    # Sidebar, Topnav, DashboardLayout
│   └── ui/                        # Button, Input, Card, Badge, Modal
├── hooks/
│   ├── useApplications.ts         # SWR + optimistic CRUD
│   ├── useInterviews.ts
│   └── useSync.ts                 # SSE client + fallback polling
├── lib/
│   ├── auth.ts                    # NextAuth config
│   ├── sheets.ts                  # Google Sheets CRUD
│   ├── sync-server.ts             # Server-side polling
│   ├── validation.ts              # Zod schemas
│   ├── i18n.ts                    # EN/ID translation
│   └── swr-config.tsx             # Global SWR config
└── types/sheets.ts                # Application, Interview types
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/applications` | List all applications |
| POST | `/api/applications` | Create application |
| GET | `/api/applications/[id]` | Get single application |
| PATCH | `/api/applications/[id]` | Update application |
| DELETE | `/api/applications/[id]` | Delete application |
| GET | `/api/interviews` | List all interviews |
| POST | `/api/interviews` | Create interview |
| ... | `/api/interviews/[id]` | CRUD for interviews |
| GET | `/api/sync/stream` | SSE real-time updates |
| GET | `/api/auth/*` | NextAuth endpoints |

## Real-time Sync

- Server polls Sheets every 15s (counts rows as change proxy)
- On change → SSE event `{ type: 'applications' \| 'interviews', timestamp }`
- Client (`useSync`) receives → `mutate()` SWR cache
- Fallback: 30s polling if SSE fails
- Exponential backoff reconnect (max 5 retries)

## i18n

Toggle language in topnav (EN/ID). All UI strings in `src/lib/i18n.ts`.

## Testing

```bash
npm test              # All tests
npm test -- --watch   # Watch mode
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm test` | Run Vitest |

## License

MIT