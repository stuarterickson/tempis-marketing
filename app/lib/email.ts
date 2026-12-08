import { SITE } from '../site';

/**
 * Member email from the Backbeat sender through Resend. Every email answers to support@backbeatgolf.com.
 * Needs RESEND_API_KEY and SIGNUP_FROM_EMAIL (e.g. "Backbeat Golf <hello@backbeatgolf.com>").
 */
export async function sendMemberEmail(input: { to: string; subject: string; html: string; text: string }): Promise<{ ok: boolean; error?: string }> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.SIGNUP_FROM_EMAIL;
  if (!key || !from) return { ok: false, error: 'RESEND_API_KEY or SIGNUP_FROM_EMAIL is not set' };
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [input.to], reply_to: SITE.supportEmail, subject: input.subject, html: input.html, text: input.text }),
    });
    if (!res.ok) return { ok: false, error: `Resend ${res.status}: ${await res.text().catch(() => '')}` };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
