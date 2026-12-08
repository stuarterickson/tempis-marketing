'use client';

/**
 * The beta tester's first name, phone and install token, kept in this browser only so the steps pages can greet
 * them ("You're in, Linda.") after a refresh or a return visit, and so I've installed it can mark their roster row.
 * Never put in a URL. Storage can be unavailable (private modes), so every read and write is guarded.
 */
const KEY = 'backbeat-beta-tester';

export interface Tester {
  firstName: string;
  phone: 'iphone' | 'android';
  /** From Backbeat's roster: what I've installed it sends to mark this sign-up installed. */
  installToken?: string;
}

export function saveTester(t: Tester): void {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(t));
  } catch {
    // Storage blocked: the pages still work, just without the name.
  }
}

export function readTester(): Tester | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const t = JSON.parse(raw) as Partial<Tester>;
    if (typeof t.firstName !== 'string') return null;
    return {
      firstName: t.firstName.slice(0, 40),
      phone: t.phone === 'android' ? 'android' : 'iphone',
      installToken: typeof t.installToken === 'string' && /^[0-9a-f-]{36}$/.test(t.installToken) ? t.installToken : undefined,
    };
  } catch {
    return null;
  }
}

/**
 * Which link brought this person (?src=…&ref=…), read from the page's address. The server prefers the first-visit
 * cookie (middleware.ts); this only stands in when the browser blocked the cookie.
 */
export function sourceFromUrl(): { src: string; ref: string } {
  try {
    const q = new URLSearchParams(window.location.search);
    const tidy = (v: string | null) => (v ?? '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40);
    return { src: tidy(q.get('src') ?? q.get('utm_source')) || 'website', ref: tidy(q.get('ref')) };
  } catch {
    return { src: 'website', ref: '' };
  }
}
