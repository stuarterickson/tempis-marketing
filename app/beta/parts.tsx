'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { readTester } from './tester';
import { BROWSER_NOTE, STUCK, type Rich } from './content';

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

/** Client-side copy of Rich.tsx's RichText (this file is a client module). */
function Words({ rich }: { rich: Rich }) {
  return (
    <>
      {rich.map((piece, i) => {
        if (typeof piece === 'string') return <span key={i}>{piece}</span>;
        if ('b' in piece) return <strong key={i} className="text-ink">{piece.b}</strong>;
        return <a key={i} className="link" href={piece.link.href}>{piece.link.text}</a>;
      })}
    </>
  );
}

export function BrowserNote() {
  return (
    <p className="rounded-[12px] bg-well px-4 py-3">
      <Words rich={BROWSER_NOTE} />
    </p>
  );
}

/**
 * I've installed it: marks this tester's roster row installed (with the time) and sends the "You're set" email, then
 * opens /beta/done. Nobody waits on it: if the record can't be made, they still go on (and we log it).
 */
export function Finish() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function onInstalled() {
    setBusy(true);
    const token = readTester()?.installToken;
    if (token) {
      try {
        const res = await fetch('/api/beta/installed', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ installToken: token }),
        });
        if (!res.ok) console.error('[beta] could not mark the install', res.status);
      } catch (err) {
        console.error('[beta] could not mark the install', err);
      }
    }
    router.push('/beta/done');
  }

  return (
    <div className="space-y-6">
      <div>
        <button type="button" className="btn btn-primary w-full" onClick={onInstalled} disabled={busy}>I’ve installed it</button>
        <p className="mt-2 text-base text-ink-soft">Tapping this tells us you’re set, so we don’t chase you.</p>
      </div>
      <p className="text-ink-soft">
        <Words rich={STUCK} />
      </p>
    </div>
  );
}
