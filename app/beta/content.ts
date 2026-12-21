import { BETA, SITE } from '../site';

/**
 * The beta's words, once: the iPhone and Android steps pages, the "You're set" page and the two emails
 * ("Your Backbeat Golf beta steps", "You're set — here's how the beta works") are all drawn from here, so a page and
 * its email can't drift apart.
 *
 * Rich text is a list of pieces: plain text, { b } for bold, { link } for a link.
 */
export type Piece = string | { b: string } | { link: { href: string; text: string } };
export type Rich = Piece[];
export type Block =
  | { kind: 'p'; rich: Rich; soft?: boolean }
  | { kind: 'button'; href: string; label: string };
export interface StepContent {
  n: number;
  title: string;
  blocks: Block[];
}
export type Phone = 'iphone' | 'android';

export const ANDROID_READY = Boolean(BETA.androidTesterGroupUrl && BETA.androidOptInUrl && BETA.googlePlayUrl);

export const STEPS_INTRO: Record<Phone, string> = {
  iphone: 'Three steps for iPhone, about 5 minutes. Keep this page open. You’ll come back to it between steps.',
  android: 'Four steps for Android, about 7 minutes. Keep this page open. You’ll come back to it between steps.',
};

export const ANDROID_WHY: Rich = [
  { b: 'Why more steps than iPhone?' },
  ' Until Backbeat is in the store, Google only lets people on our tester list install it. Steps 2 and 3 put you on that list.',
];

export const ANDROID_NOT_OPEN: Rich = [
  { b: 'The Android test version isn’t open yet.' },
  ' The buttons below switch on the day it is. Until then, Backbeat works in your phone’s browser at ',
  { link: { href: SITE.playWebUrl, text: 'app.backbeatgolf.com' } },
  ', and your rounds come with you to the app.',
];

export const BROWSER_NOTE: Rich = [
  { b: 'Teeing off in the next few minutes?' },
  ' Use Backbeat in your phone’s browser now at ',
  { link: { href: SITE.playWebUrl, text: 'app.backbeatgolf.com' } },
  ', and switch to the app later. Your rounds come with you.',
];

export const STUCK: Rich = [
  { b: 'Stuck on a step?' },
  ' Email ',
  { link: { href: `mailto:${SITE.supportEmail}?subject=Stuck%20on%20a%20beta%20step`, text: SITE.supportEmail } },
  ' with the step number. A person will sort it out with you.',
];

export const STEPS: Record<Phone, StepContent[]> = {
  iphone: [
    {
      n: 1,
      title: 'Get TestFlight',
      blocks: [
        { kind: 'p', rich: ['TestFlight is Apple’s free app for trying new apps before they reach the App Store.'] },
        { kind: 'button', href: BETA.testFlightAppUrl, label: 'Get TestFlight' },
        { kind: 'p', rich: ['Tap ', { b: 'Get' }, '. When it finishes, come back here. Already have it? Go to step 2.'] },
      ],
    },
    {
      n: 2,
      title: 'Install Backbeat',
      blocks: [
        { kind: 'button', href: BETA.testFlightPublicUrl, label: 'Open the Backbeat beta' },
        { kind: 'p', rich: ['TestFlight opens. Tap ', { b: 'Accept' }, ', then ', { b: 'Install' }, '.'] },
      ],
    },
    {
      n: 3,
      title: 'Open it and set it up',
      blocks: [
        {
          kind: 'p',
          rich: ['Tap ', { b: 'Open' }, ' in TestFlight, or find Backbeat on your home screen. A few questions, then make your account with the email you gave us.'],
        },
      ],
    },
  ],
  android: [
    {
      n: 1,
      title: 'Check your Google account',
      blocks: [
        { kind: 'button', href: BETA.playStoreHomeUrl, label: 'Open the Play Store' },
        {
          kind: 'p',
          rich: ['Tap your picture or initial at the top right. The email under your name is the one to use for the next three steps. Then come back here.'],
        },
        {
          kind: 'p',
          soft: true,
          rich: ['Button didn’t open it? Find ', { b: 'Play Store' }, ' on your home screen or in your apps, and open it yourself. Its icon is a coloured triangle.'],
        },
        {
          kind: 'p',
          soft: true,
          rich: ['If a step asks you to choose an account, pick that same email. A different account is the most common reason the install fails.'],
        },
      ],
    },
    {
      n: 2,
      title: 'Put yourself on our tester list',
      blocks: [
        { kind: 'button', href: BETA.androidTesterGroupUrl, label: 'Join our tester list' },
        { kind: 'p', rich: ['A Google page opens. Tap ', { b: 'Join group' }, ', then come back here. This is the list Google checks before it lets you install.'] },
      ],
    },
    {
      n: 3,
      title: 'Say yes to the test version',
      blocks: [
        { kind: 'button', href: BETA.androidOptInUrl, label: 'Become a tester' },
        {
          kind: 'p',
          rich: ['Google Play’s tester page opens. Tap ', { b: 'Become a tester' }, ', then come back here. Being on the list isn’t quite enough: Google asks each tester to agree once.'],
        },
        {
          kind: 'p',
          soft: true,
          rich: ['No ', { b: 'Become a tester' }, ' button, or a message that you can’t join? Google can take a few minutes to see that you joined our list in step 2. Wait 5 minutes, then tap the button above again.'],
        },
      ],
    },
    {
      n: 4,
      title: 'Install Backbeat',
      blocks: [
        { kind: 'button', href: BETA.googlePlayUrl, label: 'Open Backbeat in Google Play' },
        { kind: 'p', rich: ['Tap ', { b: 'Install' }, ', then ', { b: 'Open' }, '. If Google Play says it isn’t available, wait 10 minutes and tap the button again.'] }],
    },
  ],
};

export const KEEP_14_DAYS = {
  title: 'Please keep it on your phone for 14 days',
  body: 'Google won’t let a new app go public until 12 testers have kept it installed for 14 days in a row. Deleting it early resets that count.',
};

// ── You're set (page 5) ──────────────────────────────────────────────
export const DONE_INTRO = 'Backbeat is on your phone. Here’s what happens next.';
export const DONE_NEXT: Rich[] = [
  [{ b: 'Play a round.' }, ' On the first tee, tap ', { b: 'Start round' }, '. Score your group from one phone, or each on your own.'],
  [{ b: 'Tell us what you see.' }, ' Anything wrong, confusing or good. The how is below.'],
];
export const FEEDBACK_TITLE = 'Feedback takes one tap';
export const FEEDBACK_BODY: Rich = [
  'Tap the ',
  { b: 'speech bubble' },
  ' at the top right of any screen. It takes a picture of that screen for you, so all you do is tell us what happened.',
];
export const FEEDBACK_REPLIES = 'A real person reads every note. Replies show up in Profile › Your feedback.';
export const SAVE_CONTACT = {
  title: 'Save our contact',
  rich: [{ link: { href: `mailto:${SITE.supportEmail}`, text: SITE.supportEmail } }, '. Write any time. A person answers.'] as Rich,
};
