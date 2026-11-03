import createMiddleware from 'next-intl/middleware';
import { NextResponse, type NextRequest } from 'next/server';
import { routing } from './i18n/routing';

const handleI18nRouting = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  // Serve the English home page directly at `/`. A redirect from `/` to
  // `/en` can fail inside an already-installed service worker and make the
  // bare domain appear unreachable even though `/en` works.
  if (request.nextUrl.pathname === '/') {
    const destination = request.nextUrl.clone();
    destination.pathname = `/${routing.defaultLocale}`;
    return NextResponse.rewrite(destination);
  }

  return handleI18nRouting(request);
}

export const config = {
  // Skip all paths that should not be internationalized
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)']
};
