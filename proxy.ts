import createMiddleware from 'next-intl/middleware';
import { type NextRequest } from 'next/server';
import { defaultLocale, locales } from './i18n';

const intlMiddleware = createMiddleware({
  locales,
  defaultLocale,
});

export default function proxy(request: NextRequest) {
  return intlMiddleware(request);
}

export const config = {
  // Match all paths except API, Next internals and static files
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
