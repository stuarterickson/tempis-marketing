/**
 * Where every person came from: the first-visit record (build brief "first visit", Part 1, 2026-12-08).
 *
 * The first page view on backbeatgolf.com or app.backbeatgolf.com saves this record in a first-party cookie on
 * `.backbeatgolf.com`, so both sites share it; a later visit never overwrites it. It follows the person to the
 * beta roster and onto their Backbeat account.
 *
 * KEEP IN STEP with the app's copy: Tempis-Studio-and-Play `packages/utils/src/firstVisit.ts` — same cookie name,
 * same base64url JSON encoding, same tag rule. Change both together.
 *
 * Edge-safe (the middleware imports it): no Node APIs.
 */

export const FIRST_VISIT_COOKIE = 'bb_first_visit';
export const FIRST_VISIT_MAX_AGE_SECONDS = 60 * 60 * 24 * 365;
export const FIRST_VISIT_DOMAIN = '.backbeatgolf.com';

export interface FirstVisit {
  /** The tag: lower case letters, digits and hyphens, up to 40; anything else is "other"; none is "website". */
  src: string;
  /** Who sent it: a share code, never an email or id. */
  ref?: string;
  /** The campaign. */
  c?: string;
  /** The landing page path. */
  path?: string;
  /** The referring site's domain, e.g. google.com. */
  referrer?: string;
  /** ISO date and time of the first visit. */
  at: string;
  /** This visit's id. */
  visitId?: string;
}

const TAG = /^[a-z0-9-]{1,40}$/;

export function cleanTag(value: string | null | undefined): string | undefined {
  if (value == null) return undefined;
  const v = value.trim().toLowerCase();
  if (!v) return undefined;
  return TAG.test(v) ? v : 'other';
}

export function referrerDomain(referrer: string | null | undefined): string | undefined {
  if (!referrer) return undefined;
  try {
    const host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, '');
    if (!host || host === 'backbeatgolf.com' || host.endsWith('.backbeatgolf.com')) return undefined;
    return host.slice(0, 120);
  } catch {
    return undefined;
  }
}

export function firstVisitFrom(input: {
  search: URLSearchParams;
  path: string;
  referrer?: string | null;
  now: Date;
  visitId?: string;
}): FirstVisit {
  const q = input.search;
  const record: FirstVisit = { src: cleanTag(q.get('src') ?? q.get('utm_source')) ?? 'website', at: input.now.toISOString() };
  const ref = cleanTag(q.get('ref'));
  const c = cleanTag(q.get('c') ?? q.get('utm_campaign'));
  const path = input.path.slice(0, 200);
  const referrer = referrerDomain(input.referrer);
  if (ref) record.ref = ref;
  if (c) record.c = c;
  if (path) record.path = path;
  if (referrer) record.referrer = referrer;
  if (input.visitId) record.visitId = input.visitId;
  return record;
}

export function encodeFirstVisit(v: FirstVisit): string {
  const b64 = btoa(unescape(encodeURIComponent(JSON.stringify(v))));
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function decodeFirstVisit(value: string | null | undefined): FirstVisit | null {
  if (!value) return null;
  try {
    const json = decodeURIComponent(escape(atob(value.replace(/-/g, '+').replace(/_/g, '/'))));
    const raw = JSON.parse(json) as Partial<FirstVisit>;
    if (!raw || typeof raw !== 'object' || typeof raw.at !== 'string') return null;
    const out: FirstVisit = { src: cleanTag(raw.src) ?? 'website', at: raw.at };
    const ref = cleanTag(raw.ref);
    const c = cleanTag(raw.c);
    if (ref) out.ref = ref;
    if (c) out.c = c;
    if (typeof raw.path === 'string' && raw.path) out.path = raw.path.slice(0, 200);
    if (typeof raw.referrer === 'string' && raw.referrer) out.referrer = raw.referrer.slice(0, 120);
    if (typeof raw.visitId === 'string' && /^[0-9a-f-]{36}$/.test(raw.visitId)) out.visitId = raw.visitId;
    return out;
  } catch {
    return null;
  }
}

export function firstVisitCookieDomain(host: string | null | undefined): string | undefined {
  const h = (host ?? '').split(':')[0].toLowerCase();
  return h === 'backbeatgolf.com' || h.endsWith('.backbeatgolf.com') ? FIRST_VISIT_DOMAIN : undefined;
}
