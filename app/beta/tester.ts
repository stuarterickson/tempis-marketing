'use client';

/**
 * The beta tester's first name and phone, kept in this browser only so the
 * steps pages can greet them ("You're in, Linda.") after a refresh or a return
 * visit. Never put in a URL. Storage can be unavailable (private modes), so
 * every read and write is guarded.
 */
const KEY = 'backbeat-beta-tester';

export interface Tester {
  firstName: string;
  phone: 'iphone' | 'android';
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
    return { firstName: t.firstName.slice(0, 40), phone: t.phone === 'android' ? 'android' : 'iphone' };
  } catch {
    return null;
  }
}

/**
 * Which link first brought this person (?src=…&ref=…). Kept with the sign-up so
 * we can tell the WhatsApp post from an email or a friend's forward.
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
