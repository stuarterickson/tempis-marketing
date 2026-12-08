/**
 * The website's calls into Backbeat (app.backbeatgolf.com): the beta roster and first visits live in Backbeat's
 * database, which only Backbeat's server writes. Needs, in the hosting environment:
 *   BETA_SITE_SECRET — the shared secret Backbeat's /api/beta/* and /api/first-visit routes check
 *   PLAY_API_URL     — optional; defaults to https://app.backbeatgolf.com
 * Edge-safe (the middleware uses it).
 */
export type PlayResult<T> = { ok: true; status: number; data: T } | { ok: false; status: number; error: string };

const TIMEOUT_MS = 8000;

export async function playApi<T = unknown>(path: string, body: unknown): Promise<PlayResult<T>> {
  const secret = process.env.BETA_SITE_SECRET;
  const base = (process.env.PLAY_API_URL || 'https://app.backbeatgolf.com').replace(/\/$/, '');
  if (!secret) return { ok: false, status: 503, error: 'BETA_SITE_SECRET is not set' };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${base}${path}`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: 'no-store',
    });
    const json = (await res.json().catch(() => null)) as (T & { error?: string }) | null;
    if (!res.ok) return { ok: false, status: res.status, error: json?.error || `Backbeat answered ${res.status}` };
    return { ok: true, status: res.status, data: json as T };
  } catch (err) {
    return { ok: false, status: 502, error: err instanceof Error ? err.message : String(err) };
  } finally {
    clearTimeout(timer);
  }
}
