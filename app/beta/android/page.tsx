import type { Metadata } from 'next';
import Link from 'next/link';
import { BETA, SITE } from '../../site';
import { BrowserNote, Finish, Greeting, Step, StepLink } from '../parts';

export const metadata: Metadata = {
  title: 'Beta: Android steps',
  description: 'Four steps to install the Backbeat Golf beta on Android, about 7 minutes.',
  robots: { index: false },
};

const READY = Boolean(BETA.androidTesterGroupUrl && BETA.androidOptInUrl && BETA.googlePlayUrl);

export default function AndroidSteps() {
  return (
    <div className="mx-auto max-w-2xl space-y-6 px-5 py-12 md:py-16">
      <div className="space-y-3">
        <Greeting lead="You’re in" />
        <p className="text-[1.1875rem] leading-relaxed text-ink-soft">
          Four steps for Android, about 7 minutes. Keep this page open. You’ll come back to it between steps.
        </p>
        <p>
          <strong>Why more steps than iPhone?</strong> Until Backbeat is in the store, Google only lets people on our
          tester list install it. Steps 2 and 3 put you on that list.
        </p>
        <Link className="link" href="/beta/iphone">On an iPhone? Show the iPhone steps</Link>
      </div>

      {!READY && (
        <p role="status" className="rounded-[12px] border border-gold-text bg-gold-tint px-4 py-3">
          <strong>The Android test version isn’t open yet.</strong> The buttons below switch on the day it is. Until then,
          Backbeat works in your phone’s browser at{' '}
          <a className="link" href={SITE.playWebUrl}>app.backbeatgolf.com</a>, and your rounds come with you to the app.
        </p>
      )}

      {READY && <BrowserNote />}

      <Step n={1} title="Check your Google account">
        <p>
          Open the <strong>Play Store</strong> and tap your picture at the top right. The email under your name is the
          one to use for the next three steps.
        </p>
        <p className="text-ink-soft">
          If a step asks you to choose an account, pick that same email. A different account is the most common reason
          the install fails.
        </p>
      </Step>

      <Step n={2} title="Put yourself on our tester list">
        <StepLink href={BETA.androidTesterGroupUrl} label="Join our tester list" />
        <p>
          A Google page opens. Tap <strong>Join group</strong>, then come back here. This is the list Google checks
          before it lets you install.
        </p>
      </Step>

      <Step n={3} title="Say yes to the test version">
        <StepLink href={BETA.androidOptInUrl} label="Become a tester" />
        <p>
          Google Play’s tester page opens. Tap <strong>Become a tester</strong>, then come back here. Being on the list
          isn’t quite enough: Google asks each tester to agree once.
        </p>
      </Step>

      <Step n={4} title="Install Backbeat">
        <StepLink href={BETA.googlePlayUrl} label="Open Backbeat in Google Play" />
        <p>
          Tap <strong>Install</strong>, then <strong>Open</strong>. If Google Play says it isn’t available, wait 10
          minutes and tap the button again.
        </p>
      </Step>

      <section className="rounded-[14px] border border-stone bg-fairway-tint p-5">
        <h2 className="text-[1.125rem] font-bold">Please keep it on your phone for 14 days</h2>
        <p className="mt-1">
          Google won’t let a new app go public until 12 testers have kept it installed for 14 days in a row. Deleting it
          early resets that count.
        </p>
      </section>

      {READY && <Finish />}
    </div>
  );
}
