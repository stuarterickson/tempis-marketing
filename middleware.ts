import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';
import {
  FIRST_VISIT_COOKIE,
  FIRST_VISIT_MAX_AGE_SECONDS,
  firstVisitCookieDomain,
  firstVisitFrom,
  encodeFirstVisit,
} from './app/firstVisit';
import { playApi } from './app/lib/play';

/**
 * The first page view saves where this person came from (app/firstVisit.ts) in a first-party cookie shared with
 * app.backbeatgolf.com, and tells Backbeat about the visit (Admin's "Visited"). A cookie already there is never
 * overwritten. Recording the visit never holds up or breaks the page.
 */
export function middleware(request: NextRequest, event: NextFetchEvent) {
  if (request.cookies.has(FIRST_VISIT_COOKIE)) return NextResponse.next();
  // Link previews and crawlers don't count as a person's first visit.
  if (/bot|crawl|spider|preview|facebookexternalhit|whatsapp|slack|discord|telegram/i.test(request.headers.get('user-agent') ?? '')) {
    return NextResponse.next();
  }

  const visit = firstVisitFrom({
    search: request.nextUrl.searchParams,
    path: request.nextUrl.pathname,
    referrer: request.headers.get('referer'),
    now: new Date(),
    visitId: crypto.randomUUID(),
  });

  const response = NextResponse.next();
  response.cookies.set(FIRST_VISIT_COOKIE, encodeFirstVisit(visit), {
    domain: firstVisitCookieDomain(request.headers.get('host')),
    path: '/',
    maxAge: FIRST_VISIT_MAX_AGE_SECONDS,
    sameSite: 'lax',
    secure: request.nextUrl.protocol === 'https:',
    httpOnly: false,
  });

  event.waitUntil(
    playApi('/api/first-visit', { visit, site: 'website' })
      .then((r) => {
        if (!r.ok && r.status !== 503) console.error('[first-visit] Backbeat refused the visit', r.status, r.error);
      })
      .catch((err) => console.error('[first-visit] could not record the visit', err)),
  );
  return response;
}

export const config = {
  // Pages only: not the API, Next's own files or anything with a file extension (images, icons, fonts).
  matcher: ['/((?!api|_next|.*\\..*).*)'],
};
