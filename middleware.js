import { NextResponse } from 'next/server'
import { KNOWN_ROUTES } from './src/lib/routes.js'

// Case-variant redirects for real routes.
//
// Cannot live in next.config.mjs: Next matches a redirect source
// case-insensitively, so `source: '/How-It-Works'` ALSO matched the real
// /how-it-works route and pointed it at itself - an infinite 308 loop that took
// the page down. Only an exact string comparison can tell the two apart, and
// middleware is the place that runs.
//
// Any capitalisation of a known route is sent to the canonical lowercase path
// with a 301 - /How-It-Works and /About included. A path that is not a known
// route in lowercase is left alone so the 404 renders as normal.
const PATHS = new Set(['/', ...KNOWN_ROUTES.map((r) => '/' + r)])

export function middleware(request) {
  const { pathname, search } = request.nextUrl
  const lower = pathname.toLowerCase()
  if (pathname !== lower && PATHS.has(lower)) {
    return NextResponse.redirect(new URL(lower + search, request.url), 301)
  }
  return NextResponse.next()
}

// Skip the static assets - no need to run the check for them.
export const config = {
  matcher: '/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|site.webmanifest|.*\\.(?:webp|png|jpg|svg|ico|xml|txt|json)).*)',
}
