import type { Metadata } from 'next';
import { MessageSquare } from 'lucide-react';
import { SITE } from '../../site';
import { Greeting } from '../parts';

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
        <p className="text-[1.1875rem] leading-relaxed text-ink-soft">Backbeat is on your phone. Here’s what happens next.</p>
      </div>

      <ol className="list-decimal space-y-3 pl-6 text-[1.0625rem] leading-relaxed">
        <li><strong>Play a round.</strong> On the first tee, tap <strong>Start round</strong>. Score your group from one phone, or each on your own.</li>
        <li><strong>Tell us what you see.</strong> Anything wrong, confusing or good. The how is below.</li>
      </ol>

      <section className="space-y-3 rounded-[16px] border-2 border-fairway bg-ivory p-5">
        <h2 className="text-[1.5rem] font-bold">Feedback takes one tap</h2>
        <div className="flex items-start gap-4">
          <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-well">
            <MessageSquare className="h-6 w-6 text-fairway" strokeWidth={2} />
          </span>
          <p className="text-[1.0625rem] leading-relaxed">
            Tap the <strong>speech bubble</strong> at the top right of any screen. It takes a picture of that screen for
            you, so all you do is tell us what happened.
          </p>
        </div>
        <p className="text-base text-ink-soft">A real person reads every note. Replies show up in Profile › Your feedback.</p>
      </section>

      <section className="rounded-[12px] bg-well p-4">
        <strong>Save our contact</strong>
        <p className="mt-1">
          <a className="link" href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>. Write any time. A person answers.
        </p>
      </section>
    </div>
  );
}
