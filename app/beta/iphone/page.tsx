import type { Metadata } from 'next';
import Link from 'next/link';
import { BETA } from '../../site';
import { BrowserNote, Finish, Greeting, Step, StepLink } from '../parts';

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
        <p className="text-[1.1875rem] leading-relaxed text-ink-soft">
          Three steps for iPhone, about 5 minutes. Keep this page open. You’ll come back to it between steps.
        </p>
        <Link className="link" href="/beta/android">Not on an iPhone? Show the Android steps</Link>
      </div>

      <BrowserNote />

      <Step n={1} title="Get TestFlight">
        <p>TestFlight is Apple’s free app for trying new apps before they reach the App Store.</p>
        <StepLink href={BETA.testFlightAppUrl} label="Get TestFlight" />
        <p>Tap <strong>Get</strong>. When it finishes, come back here. Already have it? Go to step 2.</p>
      </Step>

      <Step n={2} title="Install Backbeat">
        <StepLink href={BETA.testFlightPublicUrl} label="Open the Backbeat beta" />
        <p>TestFlight opens. Tap <strong>Accept</strong>, then <strong>Install</strong>.</p>
      </Step>

      <Step n={3} title="Open it and set it up">
        <p>
          Tap <strong>Open</strong> in TestFlight, or find Backbeat on your home screen. A few questions, then make your
          account with the email you gave us.
        </p>
      </Step>

      <Finish />
    </div>
  );
}
