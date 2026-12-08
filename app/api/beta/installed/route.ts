import { NextResponse } from 'next/server';
import { playApi } from '../../../lib/play';
import { sendMemberEmail } from '../../../lib/email';
import { youreSetEmail } from '../../../beta/emails';

/*
 * I've installed it: Backbeat marks the tester's roster row installed, with the time (its /api/beta/installed, by the
 * install token Join the beta gave this browser), then "You're set — here's how the beta works" goes to them, once.
 * A failed email doesn't fail the tap (it's logged).
 */

const recent = new Map<string, number[]>();
function rateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > 10;
}

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  if (rateLimited(ip)) return NextResponse.json({ error: 'That’s a lot of taps at once. Please try again in a few minutes.' }, { status: 429 });

  let installToken = '';
  try {
    const body = (await request.json()) as { installToken?: unknown };
    installToken = typeof body.installToken === 'string' ? body.installToken : '';
  } catch {
    // handled below
  }
  if (!/^[0-9a-f-]{36}$/.test(installToken)) return NextResponse.json({ error: 'We couldn’t read that.' }, { status: 400 });

  const marked = await playApi<{ firstName: string; email: string | null; phoneType: string | null; alreadyInstalled: boolean }>(
    '/api/beta/installed',
    { installToken },
  );
  if (!marked.ok) {
    console.error('[beta] Backbeat could not mark the install', marked.status, marked.error);
    return NextResponse.json({ error: 'We couldn’t record that just now.' }, { status: marked.status === 404 ? 404 : 502 });
  }

  if (!marked.data.alreadyInstalled && marked.data.email) {
    const sent = await sendMemberEmail({ to: marked.data.email, ...youreSetEmail(marked.data.firstName) });
    if (!sent.ok) console.error('[beta] the You’re set email was not sent', sent.error);
  }
  return NextResponse.json({ ok: true });
}
