/** Site-wide facts. Change them here, never in a page. */
export const SITE = {
  name: 'Backbeat Golf',
  company: 'Backbeat Golf',
  legalName: 'Backbeat Golf LLC',
  // Registered 2026-11-13; goes live once the Vercel project and DNS are set up.
  url: 'https://backbeatgolf.com',
  playWebUrl: 'https://app.backbeatgolf.com',
  privacyUrl: 'https://app.backbeatgolf.com/privacy',
  // The one contact address everywhere (CEO, 2026-12-08). Google Workspace alias.
  supportEmail: 'support@backbeatgolf.com',
  tagline: 'The scorecard, handled.',
} as const;

/**
 * The beta's install links. An empty value shows its step as "Coming soon".
 * iPhone: the Public Beta group in TestFlight (set up 2026-12-08).
 * Android: the closed test "Closed testing - Alpha" and its Google Group (set up 2026-12-12).
 */
export const BETA = {
  testFlightAppUrl: 'https://apps.apple.com/app/testflight/id899247664',
  testFlightPublicUrl: 'https://testflight.apple.com/join/XjTX3etP',
  androidTesterGroupUrl: 'https://groups.google.com/g/backbeat-golf-beta-testers',
  androidOptInUrl: 'https://play.google.com/apps/testing/com.tempislabs.play',
  googlePlayUrl: 'https://play.google.com/store/apps/details?id=com.tempislabs.play',
  /** Step 1 on Android: opens the Play Store app on the phone (on a computer, Google Play in the browser). */
  playStoreHomeUrl: 'https://play.google.com/store/apps',
} as const;

/** The side games Backbeat settles today (packages/utils/src/casualGames in the app repo). */
export const SIDE_GAMES = [
  'Skins',
  'Nassau',
  'Wolf',
  'Vegas',
  'Sixes',
  'Nines',
  'Snake',
  'Rabbit',
  'Hammer',
  'Junk',
  'Bingo Bango Bongo',
  'Stableford',
] as const;
