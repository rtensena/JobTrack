import { auth } from '@/lib/auth';
import { NextResponse } from 'next/server';

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isAuthPage = req.nextUrl.pathname.startsWith('/auth');
  const isDashboard = req.nextUrl.pathname.startsWith('/dashboard') ||
                      req.nextUrl.pathname.startsWith('/applications') ||
                      req.nextUrl.pathname.startsWith('/board') ||
                      req.nextUrl.pathname.startsWith('/interviews') ||
                      req.nextUrl.pathname.startsWith('/analytics') ||
                      req.nextUrl.pathname.startsWith('/settings');

  if (!isLoggedIn && isDashboard) {
    return NextResponse.redirect(new URL('/auth/signin', req.nextUrl));
  }

  const isSignIn = req.nextUrl.pathname === '/auth/signin';

  if (isLoggedIn && isAuthPage && !isSignIn) {
    return NextResponse.redirect(new URL('/dashboard', req.nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};