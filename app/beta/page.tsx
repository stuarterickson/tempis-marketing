import type { Metadata } from 'next';
import Link from 'next/link';
import JoinForm from './JoinForm';
import { SITE } from '../site';

export const metadata: Metadata = {
  title: 'Join the beta',
  description: 'Backbeat Golf keeps the card for your group, catches score mistakes on the spot and settles the bets. Join the free beta on iPhone or Android.',
};

/* Problem–Solution Library P-01, P-02, P-03 and P-07, in the golfer's own words. */
const CARDS = [
  {
    title: 'Booked the tee time? Stop chasing who’s in.',
    body: 'Send one invitation. It lands in the app, their inbox or your group’s WhatsApp or text thread, whichever they use. Whoever says yes first gets the spots, and anyone late is told, politely, that the group is full. You never chase a reply.',
    kicker: 'One message. A full foursome.',
  },
  {
    title: 'Settling up shouldn’t take longer than the back nine.',
    body: 'Beers on the table, three bets running and four of you arguing about the press on 14. Backbeat keeps every game as you play and settles it to the dollar on the 18th green.',
    kicker: 'The math is done before the beers arrive.',
  },
  {
    title: '“Wait. I had you for a six.”',
    body: 'Every group has the hole nobody agrees on, and the argument outlasts the round. Score on your own phones and Backbeat flags any hole where two scores differ, then asks which is right before anyone signs. Settled at the 18th green, not in the parking lot.',
    kicker: 'Nobody signs a wrong card.',
  },
  {
    title: 'Want to get better, not just keep score?',
    body: 'Fairways, greens, putts, sand saves and scrambling go in on the same screen as your score, so fast your partners won’t notice. Backbeat does the math: trends over your season, how you play par 3s, 4s and 5s, and after every round, which of your goals you hit.',
    kicker: 'Know your game, not just your score.',
  },
];

const ASKS = [
  'Play your normal rounds with Backbeat.',
  'When something is wrong or confusing, tap the speech bubble at the top right of any screen and tell us. It sends us a picture of the screen.',
];

export default function BetaPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-12 md:grid-cols-[1.1fr_0.9fr] md:py-20">
      <div>
        <p className="font-semibold text-fairway">Free beta · iPhone and Android</p>
        <h1 className="mt-2 text-[2.75rem] font-semibold leading-[1.08] tracking-tight md:text-[3.25rem]">The scorecard, handled.</h1>
        <p className="mt-4 text-[1.1875rem] leading-relaxed text-ink-soft">
          Backbeat Golf keeps the card for your group, catches score mistakes on the spot and settles the bets.
          Join the beta and play with it before anyone else.
        </p>
        <div className="mt-6 md:hidden">
          <a href="#join" className="btn btn-primary w-full">Join the beta</a>
          <p className="mt-2 text-base text-ink-soft">About 5 minutes, start to finish.</p>
        </div>

        <h2 className="mt-10 text-[1.75rem] font-bold">Which one is you?</h2>
        <div className="mt-4 grid gap-4">
          {CARDS.map((c) => (
            <section key={c.title} className="rounded-[14px] border border-stone bg-ivory p-5">
              <h3 className="text-[1.25rem] font-bold leading-snug">{c.title}</h3>
              <p className="mt-2 leading-relaxed">{c.body}</p>
              <p className="mt-3 text-[1.0625rem] font-semibold text-fairway">{c.kicker}</p>
            </section>
          ))}
        </div>

        <h2 className="mt-10 text-[1.375rem] font-bold">What the beta asks</h2>
        <ul className="mt-3 space-y-3">
          {ASKS.map((a) => (
            <li key={a} className="flex gap-3"><span aria-hidden className="mt-[0.6rem] h-2 w-2 shrink-0 rounded-full bg-fairway" />{a}</li>
          ))}
        </ul>
      </div>

      <div id="join" className="scroll-mt-24 md:sticky md:top-24 md:self-start">
        <JoinForm />
        <p className="mt-4 text-base text-ink-soft">
          Questions? Email <a className="link" href={`mailto:${SITE.supportEmail}`}>{SITE.supportEmail}</a>. A person answers.
          We don’t sell your information. <Link className="link" href={SITE.privacyUrl}>Privacy</Link>
        </p>
      </div>
    </div>
  );
}
