import { NextResponse, type NextFetchEvent, type NextRequest } from 'next/server';
import {
  FIRST_VISIT_COOKIE,
  FIRST_VISIT_MAX_AGE_SECONDS,
  firstVisitCookieDomain,
  firstVisitFrom,
  encodeFirstVisit,
} from './app/firstVisit';
import { playApi } from './app/lib/play';
import { getDestination, getMode, isGetPath, carriedParams } from './app/getRedirect';

const BOTS = /bot|crawl|spider|preview|facebookexternalhit|whatsapp|slack|discord|telegram/i;

/** How long a /get scan waits for its visit to be recorded before it is sent on anyway. */
const GET_RECORD_WAIT_MS = 1500;

/**
 * The first page view saves where this person came from (app/firstVisit.ts) in a first-party cookie shared with
 * app.backbeatgolf.com, and tells Backbeat about the visit (Admin's "Visited"). A cookie already there is never
 * overwritten. Recording the visit never holds up or breaks the page. /get is the QR cards' redirect (below).
 */
export async function middleware(request: NextRequest, event: NextFetchEvent) {
  if (isGetPath(request.nextUrl.pathname)) return getRedirect(request, event);
  // next.config.ts skips Next's trailing-slash redirect for /get's sake; every other page keeps it here.
  if (request.nextUrl.pathname.length > 1 && request.nextUrl.pathname.endsWith('/')) {
    // A plain URL: Next's own URL object puts the slash back.
    const url = new URL(request.url);
    url.pathname = url.pathname.replace(/\/+$/, '') || '/';
    return NextResponse.redirect(url, 308);
  }
  if (request.cookies.has(FIRST_VISIT_COOKIE)) return NextResponse.next();
  // Link previews and crawlers don't count as a person's first visit.
  if (BOTS.test(request.headers.get('user-agent') ?? '')) {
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

/**
 * /get (the QR cards, app/getRedirect.ts): every scan is recorded under its tag (src=qr-card when none came), in
 * beta and at launch, so Admin's Corporate > Marketing "Visited" counts card scans; then a temporary redirect.
 * A person with no first-visit cookie gets it here, so the page they land on doesn't record the same scan again.
 * Recording waits at most GET_RECORD_WAIT_MS and finishes in the background; it never stops the redirect.
 */
async function getRedirect(request: NextRequest, event: NextFetchEvent) {
  const userAgent = request.headers.get('user-agent');
  const destination = getDestination({
    mode: getMode(process.env.GET_MODE),
    origin: request.nextUrl.origin,
    search: request.nextUrl.searchParams,
    userAgent,
    appStoreUrl: process.env.APP_STORE_URL,
    googlePlayUrl: process.env.GOOGLE_PLAY_URL,
  });
  const response = NextResponse.redirect(destination, 307);
  response.headers.set('Cache-Control', 'no-store');
  if (BOTS.test(userAgent ?? '')) return response;

  const visit = firstVisitFrom({
    search: carriedParams(request.nextUrl.searchParams),
    path: '/get',
    referrer: request.headers.get('referer'),
    now: new Date(),
    visitId: crypto.randomUUID(),
  });
  if (!request.cookies.has(FIRST_VISIT_COOKIE)) {
    response.cookies.set(FIRST_VISIT_COOKIE, encodeFirstVisit(visit), {
      domain: firstVisitCookieDomain(request.headers.get('host')),
      path: '/',
      maxAge: FIRST_VISIT_MAX_AGE_SECONDS,
      sameSite: 'lax',
      secure: request.nextUrl.protocol === 'https:',
      httpOnly: false,
    });
  }

  const recorded = playApi('/api/first-visit', { visit, site: 'website' })
    .then((r) => {
      if (!r.ok && r.status !== 503) console.error('[get] Backbeat refused the visit', r.status, r.error);
    })
    .catch((err) => console.error('[get] could not record the visit', err));
  event.waitUntil(recorded);
  await Promise.race([recorded, new Promise((resolve) => setTimeout(resolve, GET_RECORD_WAIT_MS))]);
  return response;
}
