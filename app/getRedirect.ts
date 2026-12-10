/**
 * backbeatgolf.com/get — the address printed on the QR cards. It must keep working, unchanged, from the beta
 * through launch, so it never shows a page: it only sends the person on.
 *
 *   GET_MODE=beta (the default)  everyone goes to /beta, with every query parameter kept
 *   GET_MODE=launch              iPhone / iPad → APP_STORE_URL, Android → GOOGLE_PLAY_URL,
 *                                anything else → the home page with every query parameter kept
 *
 * No src on the link means it came from a card: src=qr-card.
 *
 * Always a temporary redirect (307). A permanent one (301 / 308) is cached by the phone, and anyone who scanned
 * during the beta would keep landing on /beta after launch.
 *
 * Edge-safe (the middleware imports it): no Node APIs.
 */

export type GetMode = 'beta' | 'launch';

export const GET_DEFAULT_SRC = 'qr-card';

/** /get, /GET, /Get, /get/ … */
export function isGetPath(pathname: string): boolean {
  return /^\/get\/?$/i.test(pathname);
}

export function getMode(value: string | undefined): GetMode {
  return value?.trim().toLowerCase() === 'launch' ? 'launch' : 'beta';
}

export type Device = 'ios' | 'android' | 'other';

export function deviceFrom(userAgent: string | null | undefined): Device {
  const ua = userAgent ?? '';
  // Android first: some Android browsers also mention "like iPhone" in odd builds; Android never says iPhone alone.
  if (/android/i.test(ua)) return 'android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
  return 'other';
}

/** The query parameters to carry on: all of them, with src=qr-card added when none came. */
export function carriedParams(search: URLSearchParams): URLSearchParams {
  const out = new URLSearchParams(search);
  if (!(out.get('src') ?? '').trim()) out.set('src', GET_DEFAULT_SRC);
  return out;
}

/**
 * Where /get sends this visit. `origin` is the site's own origin (https://backbeatgolf.com).
 * In launch mode a store link that isn't set sends the person to the home page instead of a broken link.
 */
export function getDestination(input: {
  mode: GetMode;
  origin: string;
  search: URLSearchParams;
  userAgent: string | null | undefined;
  appStoreUrl?: string;
  googlePlayUrl?: string;
}): string {
  const params = carriedParams(input.search);
  const onSite = (path: string) => {
    const url = new URL(path, input.origin);
    url.search = params.toString();
    return url.toString();
  };
  if (input.mode === 'beta') return onSite('/beta');

  const device = deviceFrom(input.userAgent);
  const appStore = input.appStoreUrl?.trim();
  const googlePlay = input.googlePlayUrl?.trim();
  if (device === 'ios' && appStore) return appStore;
  if (device === 'android' && googlePlay) return googlePlay;
  return onSite('/');
}
