import { vi } from 'vitest';

// Mock next/server before anything loads
vi.mock('next/server', () => ({
  NextResponse: class {
    static redirect(url: string | URL) {
      return { status: 307, headers: { location: url.toString() } };
    }
  },
  NextRequest: class {},
}));

vi.mock('next/navigation', () => ({
  redirect: vi.fn(),
  useRouter: vi.fn(),
  usePathname: vi.fn(),
}));

// Mock next-auth with proper default export
vi.mock('next-auth', () => ({
  default: vi.fn((config: any) => ({
    handlers: { GET: () => {}, POST: () => {} },
    auth: () => {},
    signIn: () => {},
    signOut: () => {},
    ...config,
  })),
  getServerSession: vi.fn(),
  NextAuth: vi.fn((config: any) => ({
    handlers: { GET: () => {}, POST: () => {} },
    auth: () => {},
    signIn: () => {},
    signOut: () => {},
    ...config,
  })),
}));

vi.mock('next-auth/providers/google', () => ({
  default: () => ({
    id: 'google',
    name: 'Google',
    type: 'oauth',
    authorization: { params: {} },
  }),
}));

// Mock React
vi.mock('react', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useState: vi.fn(),
    useEffect: vi.fn(),
    useContext: vi.fn(),
  };
});