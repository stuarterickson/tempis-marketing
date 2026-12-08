import type { Metadata } from 'next';
import Link from 'next/link';
import { STEPS, STEPS_INTRO } from '../content';
import { BrowserNote, Finish, Greeting, Step } from '../parts';
import { StepBlocks } from '../Rich';

export const metadata: Metadata = {
  title: 'Beta: iPhone steps',
  description: 'Three steps to install the Backbeat Golf beta on iPhone, about 5 minutes.',
  robots: { index: false },
};

export default function IphoneSteps() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-5 py-12 md:py-16">
      <div className="space-y-3">
        <Greeting lead="You’re in" />
        <p className="text-[1.1875rem] leading-relaxed text-ink-soft">{STEPS_INTRO.iphone}</p>
        <Link className="link" href="/beta/android">Not on an iPhone? Show the Android steps</Link>
      </div>

      <BrowserNote />

      {STEPS.iphone.map((s) => (
        <Step key={s.n} n={s.n} title={s.title}>
          <StepBlocks blocks={s.blocks} />
        </Step>
      ))}

      <Finish />
    </div>
  );
}
