import type { Metadata } from 'next';
import Link from 'next/link';
import { ANDROID_NOT_OPEN, ANDROID_READY, ANDROID_WHY, KEEP_14_DAYS, STEPS, STEPS_INTRO } from '../content';
import { BrowserNote, Finish, Greeting, Step } from '../parts';
import { RichText, StepBlocks } from '../Rich';

export const metadata: Metadata = {
  title: 'Beta: Android steps',
  description: 'Four steps to install the Backbeat Golf beta on Android, about 7 minutes.',
  robots: { index: false },
};

export default function AndroidSteps() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-5 py-12 md:py-16">
      <div className="space-y-3">
        <Greeting lead="You’re in" />
        <p className="text-[1.1875rem] leading-relaxed text-ink-soft">{STEPS_INTRO.android}</p>
        <p><RichText rich={ANDROID_WHY} /></p>
        <Link className="link" href="/beta/iphone">On an iPhone? Show the iPhone steps</Link>
      </div>

      {!ANDROID_READY && (
        <p role="status" className="rounded-[12px] border border-gold-text bg-gold-tint px-4 py-3">
          <RichText rich={ANDROID_NOT_OPEN} />
        </p>
      )}

      {ANDROID_READY && <BrowserNote />}

      {STEPS.android.map((s) => (
        <Step key={s.n} n={s.n} title={s.title}>
          <StepBlocks blocks={s.blocks} />
        </Step>
      ))}

      <section className="rounded-[14px] border border-stone bg-fairway-tint p-5">
        <h2 className="text-[1.125rem] font-bold">{KEEP_14_DAYS.title}</h2>
        <p className="mt-1">{KEEP_14_DAYS.body}</p>
      </section>

      {ANDROID_READY && <Finish />}
    </div>
  );
}
