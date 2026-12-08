'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { readTester } from './tester';
import { SITE } from '../site';

/** "You're in, Linda." — the name comes from this browser; without it, "You're in." */
export function Greeting({ lead }: { lead: string }) {
  const [first, setFirst] = useState('');
  useEffect(() => {
    setFirst(readTester()?.firstName ?? '');
  }, []);
  return (
    <h1 className="text-[2.5rem] font-semibold leading-[1.08] tracking-tight md:text-[3rem]">
      {lead}{first ? `, ${first}` : ''}.
    </h1>
  );
}

export function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className="flex gap-4 rounded-[14px] border border-stone bg-ivory p-5">
      <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-fairway text-[1.125rem] font-bold text-ivory">{n}</span>
      <div className="min-w-0 flex-1 space-y-3">
        <h2 className="text-[1.375rem] font-bold leading-snug">
          <span className="sr-only">Step {n}: </span>{title}
        </h2>
        {children}
      </div>
    </section>
  );
}

/** A step's button: a real link when we have it, otherwise a flat "Coming soon". */
export function StepLink({ href, label }: { href: string; label: string }) {
  if (!href) {
    return <button type="button" className="btn btn-secondary w-full" disabled>{label} · coming soon</button>;
  }
  return <a className="btn btn-secondary w-full text-center" href={href} target="_blank" rel="noopener noreferrer">{label}</a>;
}

export function BrowserNote() {
  return (
    <p className="rounded-[12px] bg-well px-4 py-3">
      <strong>Teeing off in the next few minutes?</strong> Use Backbeat in your phone’s browser now at{' '}
      <a className="link" href={SITE.playWebUrl}>app.backbeatgolf.com</a>, and switch to the app later. Your rounds come with you.
    </p>
  );
}

export function Finish() {
  return (
    <div className="space-y-6">
      <div>
        <Link href="/beta/done" className="btn btn-primary w-full">I’ve installed it</Link>
        <p className="mt-2 text-base text-ink-soft">Tapping this tells us you’re set, so we don’t chase you.</p>
      </div>
      <p className="text-ink-soft">
        <strong className="text-ink">Stuck on a step?</strong> Email{' '}
        <a className="link" href={`mailto:${SITE.supportEmail}?subject=Stuck%20on%20a%20beta%20step`}>{SITE.supportEmail}</a>{' '}
        with the step number. A person will sort it out with you.
      </p>
    </div>
  );
}
