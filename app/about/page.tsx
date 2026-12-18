import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '../site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Backbeat Golf is built by Stuart Erickson: more than 40 years of building software for everyday users, and a golfer who has the same problems you do.',
};

const STORY = [
  'Backbeat Golf is built by Stuart Erickson.',
  'Software is the work he couldn’t put down. For more than 40 years he has built it for everyday users, and his real skill is listening. When someone asks for a feature, he hears the problem behind it and solves that, for everyone. And if you ever find yourself asking “why do I have to enter this?”, that’s his to fix. You enter only what you care about, when it matters.',
  'Golf is the game he can’t put down. The regular game, the side bets, keeping the card straight, knowing which stats are actually worth keeping and which goals are realistic: he knows these problems because he has them too.',
  'Put the two together and you get software that starts with the basics and gets them right. Every message sent from the app’s feedback button is read and truly considered.',
  'The goal isn’t to get rich. It’s to give something back to the game he loves and the friends he plays it with, and to see whether he can build an app that even the most stubborn pencil-and-paper scorekeeper admits is simpler.',
];

/* Sizes from the About brief (2026-12-18): 40px at a 375px phone up to 72px at 1280px, and so on. */
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 text-ink md:px-8">
      {/* Opening */}
      <section className="pt-24 pb-[72px]">
        <h1 className="text-balance text-[clamp(2.5rem,1.671rem+3.536vw,4.5rem)] leading-[1.04] tracking-[-0.03em]">
          {SITE.tagline}
        </h1>
        <p className="mt-7 max-w-[680px] text-[1.375rem] leading-[2.125rem] text-ink-soft">
          Backbeat Golf is the app golfers use to score their rounds, settle their side games and fill their tee
          times. It’s free on iPhone and Android.
        </p>
      </section>

      <hr className="h-px border-0 bg-stone" />

      {/* Who builds it */}
      <section
        aria-labelledby="who-heading"
        className="grid gap-6 pt-[72px] pb-24 min-[800px]:grid-cols-[1fr_2fr] min-[800px]:gap-16"
      >
        <h2 id="who-heading" className="text-[1.875rem] leading-9 tracking-[-0.02em]">Who builds it</h2>
        <div className="max-w-[680px] space-y-5 text-[1.125rem] leading-[1.875rem]">
          {STORY.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      {/* Closing band: the honour board */}
      <section
        aria-labelledby="try-heading"
        className="mb-24 flex flex-col items-start gap-8 rounded-[20px] bg-graphite p-8 md:flex-row md:items-center md:justify-between md:p-14"
      >
        <div>
          <div aria-hidden className="h-[2px] w-24 bg-gold" />
          <h2
            id="try-heading"
            className="mt-6 text-[clamp(1.75rem,1.439rem+1.326vw,2.5rem)] leading-[1.15] tracking-[-0.02em] text-on-dark"
          >
            Try it on your next round.
          </h2>
          <p className="mt-3 text-[1.0625rem] leading-7 text-on-dark-soft">
            Free on iPhone and Android. Questions?{' '}
            <a href={`mailto:${SITE.supportEmail}`} className="text-on-dark underline underline-offset-4">
              {SITE.supportEmail}
            </a>
          </p>
        </div>
        <Link
          href="/beta"
          className="inline-flex min-h-11 shrink-0 items-center rounded-[12px] bg-flag px-7 py-4 text-[1.125rem] font-semibold leading-none text-graphite-deep focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-on-dark"
        >
          Join the beta
        </Link>
      </section>
    </div>
  );
}
