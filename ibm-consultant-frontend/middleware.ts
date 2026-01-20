import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  const pathname = request.nextUrl.pathname;

  console.log('MIDDLEWARE RUN:', pathname, token);

  const protectedRoutes = [
    '/dashboard',
    '/profile',
    '/catatan',
    '/laporan',
  ];

  const isProtected = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtected && !token) {
    return NextResponse.redirect(
      new URL('/login', request.url)
    );
  }

  if (pathname === '/login' && token) {
    return NextResponse.redirect(
      new URL('/dashboard', request.url)
    );
  }

  return NextResponse.next();
}


export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/catatan/:path*',
    '/laporan/:path*',
    '/login',
  ],
};
