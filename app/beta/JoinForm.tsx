'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { saveTester, sourceFromUrl } from './tester';

type Phone = 'iphone' | 'android';

const STEPS_LINE: Record<Phone, string> = {
  iphone: 'Next: three steps for iPhone, about 5 minutes.',
  android: 'Next: four steps for Android, about 7 minutes.',
};

/**
 * "How to join": name, email and phone, then straight to the steps. Nobody
 * waits on a person. The sign-up goes on Backbeat's tester roster and their
 * steps go to their inbox in the same request; if that fails, they still get
 * their steps (and we log it), because a lost sign-up record costs us less
 * than a lost tester.
 */
export default function JoinForm() {
  const router = useRouter();
  const [phone, setPhone] = useState<Phone>('iphone');
  const [guessed, setGuessed] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (/android/i.test(navigator.userAgent)) setPhone('android');
    if (/android|iphone|ipad|ipod/i.test(navigator.userAgent)) setGuessed(true);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    setBusy(true);
    const firstName = name.split(/\s+/)[0] ?? '';
    saveTester({ firstName, phone });

    // One request: the roster row (with where they came from) and the "Your Backbeat Golf beta steps" email.
    // At most a few seconds; if it fails they still get their steps.
    const { src, ref } = sourceFromUrl();
    const body = JSON.stringify({ kind: 'beta', name, email, phone, src, ref, website: String(data.get('website') ?? '') });
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    try {
      const res = await fetch('/api/signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, signal: controller.signal });
      const json = (await res.json().catch(() => null)) as { installToken?: string } | null;
      if (res.ok && json?.installToken) saveTester({ firstName, phone, installToken: json.installToken });
      else console.error('[beta] sign-up record failed', res.status);
    } catch (err) {
      console.error('[beta] sign-up record failed', err);
    } finally {
      clearTimeout(timer);
    }
    router.push(`/beta/${phone}`);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6 rounded-[14px] border border-stone bg-ivory p-6 md:p-8">
      <div>
        <h2 className="text-[1.75rem] font-bold">How to join</h2>
        <p className="mt-1 text-ink-soft">About 5 minutes, start to finish. No waiting for an email.</p>
      </div>

      <fieldset>
        <legend className="mb-2 font-semibold">Which phone do you have?</legend>
        <div className="grid grid-cols-2 gap-2.5">
          {(['iphone', 'android'] as const).map((p) => (
            <label key={p} className="choice relative">
              <input type="radio" name="phone" value={p} checked={phone === p} onChange={() => setPhone(p)} />
              <span>{p === 'iphone' ? 'iPhone' : 'Android'}</span>
            </label>
          ))}
        </div>
        {guessed && <p className="mt-1.5 text-base text-ink-soft">We picked this from the phone you’re on. Change it if it’s wrong.</p>}
      </fieldset>

      <div>
        <label htmlFor="name" className="mb-2 block font-semibold">Your name</label>
        <input id="name" name="name" className="field" autoComplete="name" required maxLength={80} />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block font-semibold">Email</label>
        <input id="email" name="email" type="email" className="field" autoComplete="email" inputMode="email" required maxLength={120} />
      </div>

      {/* Spam trap: people never see or fill this. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <button type="submit" className="btn btn-primary w-full" disabled={busy}>Join the beta</button>
        <p className="mt-2 text-base text-ink-soft">{STEPS_LINE[phone]}</p>
      </div>
    </form>
  );
}
