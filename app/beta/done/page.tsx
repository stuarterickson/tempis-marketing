import type { Metadata } from 'next';
import { MessageSquare } from 'lucide-react';
import { DONE_INTRO, DONE_NEXT, FEEDBACK_BODY, FEEDBACK_REPLIES, FEEDBACK_TITLE, SAVE_CONTACT } from '../content';
import { Greeting } from '../parts';
import { RichText } from '../Rich';

export const metadata: Metadata = {
  title: 'Beta: you’re set',
  description: 'What happens next in the Backbeat Golf beta, and how to send feedback.',
  robots: { index: false },
};

export default function BetaDone() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-5 py-12 md:py-16">
      <div className="space-y-3">
        <Greeting lead="You’re set" />
        <p className="text-[1.1875rem] leading-relaxed text-ink-soft">{DONE_INTRO}</p>
      </div>

      <ol className="list-decimal space-y-3 pl-6 text-[1.0625rem] leading-relaxed">
        {DONE_NEXT.map((rich, i) => <li key={i}><RichText rich={rich} /></li>)}
      </ol>

      <section className="space-y-3 rounded-[16px] border-2 border-fairway bg-ivory p-5">
        <h2 className="text-[1.5rem] font-bold">{FEEDBACK_TITLE}</h2>
        <div className="flex items-start gap-4">
          <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-well">
            <MessageSquare className="h-6 w-6 text-fairway" strokeWidth={2} />
          </span>
          <p className="text-[1.0625rem] leading-relaxed"><RichText rich={FEEDBACK_BODY} /></p>
        </div>
        <p className="text-base text-ink-soft">{FEEDBACK_REPLIES}</p>
      </section>

      <section className="rounded-[12px] bg-well p-4">
        <strong>{SAVE_CONTACT.title}</strong>
        <p className="mt-1"><RichText rich={SAVE_CONTACT.rich} /></p>
      </section>
    </div>
  );
}
