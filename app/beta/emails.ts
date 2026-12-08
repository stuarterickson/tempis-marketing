import { SITE } from '../site';
import {
  ANDROID_NOT_OPEN,
  ANDROID_READY,
  ANDROID_WHY,
  BROWSER_NOTE,
  DONE_INTRO,
  DONE_NEXT,
  FEEDBACK_BODY,
  FEEDBACK_REPLIES,
  FEEDBACK_TITLE,
  KEEP_14_DAYS,
  SAVE_CONTACT,
  STEPS,
  STEPS_INTRO,
  STUCK,
  type Phone,
  type Rich,
} from './content';

/**
 * The beta's two emails, drawn from the same words as the pages (app/beta/content.ts):
 *   "Your Backbeat Golf beta steps" — at once on Join the beta, with the steps for their phone;
 *   "You're set — here's how the beta works" — when they tap I've installed it (page 5).
 * Email clients can't read the site's CSS: colours are the brand's values, inline.
 */
// The site's own values (app/globals.css), since email clients can't read CSS variables.
const C = {
  ink: '#10301D',
  soft: '#4C5857',
  fairway: '#237849',
  cream: '#FCFAF7',
  ivory: '#FFFFFF',
  stone: '#B7E0C4',
  well: '#F5F1EA',
  gold: '#FCF4E4',
  goldEdge: '#795B02',
  fairwayTint: '#EBFAEF',
};

const FONT = "Inter, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function richHtml(rich: Rich): string {
  return rich
    .map((p) => {
      if (typeof p === 'string') return esc(p);
      if ('b' in p) return `<strong style="color:${C.ink}">${esc(p.b)}</strong>`;
      return `<a href="${esc(p.link.href)}" style="color:${C.fairway};font-weight:600">${esc(p.link.text)}</a>`;
    })
    .join('');
}

function richText(rich: Rich): string {
  return rich
    .map((p) => {
      if (typeof p === 'string') return p;
      if ('b' in p) return p.b;
      return p.link.href.startsWith('mailto:') || p.link.href === `https://${p.link.text}` ? p.link.text : `${p.link.text} (${p.link.href})`;
    })
    .join('');
}

/** The email's stand-in for the page's I've installed it button: a link to the steps page, where they tap it. */
const FINISH = (phone: Phone): Rich => [
  'When it’s on your phone, tap ',
  { link: { href: `${SITE.url}/beta/${phone}`, text: 'I’ve installed it' } },
  ' on the steps page so we don’t chase you.',
];

function button(href: string, label: string): string {
  if (!href) {
    return `<div style="margin:12px 0;padding:14px 16px;border-radius:12px;background:${C.well};color:${C.soft};font-weight:600;text-align:center">${esc(label)} · coming soon</div>`;
  }
  return `<a href="${esc(href)}" style="display:block;margin:12px 0;padding:14px 16px;border-radius:12px;border:2px solid ${C.ink};background:${C.ivory};color:${C.ink};font-weight:600;text-align:center;text-decoration:none">${esc(label)}</a>`;
}

function shell(title: string, body: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title></head>
<body style="margin:0;padding:0;background:${C.cream};font-family:${FONT};color:${C.ink};font-size:16px;line-height:1.55">
<div style="max-width:560px;margin:0 auto;padding:24px 16px">
<div style="font-weight:700;font-size:18px;color:${C.fairway};margin-bottom:16px">Backbeat Golf</div>
${body}
<p style="margin:24px 0 0;font-size:14px;color:${C.soft}">The Backbeat team · <a href="${SITE.url}" style="color:${C.fairway}">backbeatgolf.com</a></p>
</div></body></html>`;
}

function para(rich: Rich, soft = false): string {
  return `<p style="margin:0 0 12px;${soft ? `color:${C.soft}` : ''}">${richHtml(rich)}</p>`;
}

function card(inner: string, style = ''): string {
  return `<div style="margin:0 0 16px;padding:20px;border-radius:14px;border:1px solid ${C.stone};background:${C.ivory};${style}">${inner}</div>`;
}

export function betaStepsEmail(phone: Phone, firstName: string): { subject: string; html: string; text: string } {
  const subject = 'Your Backbeat Golf beta steps';
  const steps = STEPS[phone];
  const hi = firstName ? `You’re in, ${firstName}.` : 'You’re in.';
  const intro = STEPS_INTRO[phone].replace(' Keep this page open. You’ll come back to it between steps.', ' Here they are, so you can finish from your inbox.');
  const otherPhone = phone === 'iphone'
    ? `<a href="${SITE.url}/beta/android" style="color:${C.fairway};font-weight:600">Not on an iPhone? Show the Android steps</a>`
    : `<a href="${SITE.url}/beta/iphone" style="color:${C.fairway};font-weight:600">On an iPhone? Show the iPhone steps</a>`;

  const notice = phone === 'android'
    ? (ANDROID_READY ? card(para(BROWSER_NOTE), `background:${C.well};border:none`) : card(para(ANDROID_NOT_OPEN), `background:${C.gold};border-color:${C.goldEdge}`))
    : card(para(BROWSER_NOTE), `background:${C.well};border:none`);

  const stepCards = steps
    .map((s) => card(
      `<div style="font-size:20px;font-weight:700;margin:0 0 8px"><span style="display:inline-block;width:32px;height:32px;line-height:32px;border-radius:16px;background:${C.fairway};color:${C.ivory};text-align:center;font-size:16px;margin-right:8px">${s.n}</span>${esc(s.title)}</div>`
      + s.blocks.map((b) => (b.kind === 'button' ? button(b.href, b.label) : para(b.rich, b.soft))).join(''),
    ))
    .join('');

  const keep = phone === 'android'
    ? card(`<div style="font-weight:700;margin:0 0 4px">${esc(KEEP_14_DAYS.title)}</div><p style="margin:0">${esc(KEEP_14_DAYS.body)}</p>`, `background:${C.fairwayTint}`)
    : '';

  const finish = phone === 'android' && !ANDROID_READY
    ? ''
    : para(FINISH(phone));

  const html = shell(subject, [
    `<h1 style="margin:0 0 8px;font-size:28px;line-height:1.15">${esc(hi)}</h1>`,
    `<p style="margin:0 0 8px;font-size:17px;color:${C.soft}">${esc(intro)}</p>`,
    phone === 'android' ? para(ANDROID_WHY) : '',
    `<p style="margin:0 0 16px">${otherPhone}</p>`,
    notice,
    stepCards,
    keep,
    finish,
    para(STUCK, true),
  ].join('\n'));

  const textSteps = steps
    .map((s) => [`${s.n}. ${s.title}`, ...s.blocks.map((b) => (b.kind === 'button' ? `   ${b.label}: ${b.href || 'coming soon'}` : `   ${richText(b.rich)}`))].join('\n'))
    .join('\n\n');
  const text = [
    hi,
    intro,
    phone === 'android' ? richText(ANDROID_WHY) : '',
    phone === 'android' && !ANDROID_READY ? richText(ANDROID_NOT_OPEN) : richText(BROWSER_NOTE),
    textSteps,
    phone === 'android' ? `${KEEP_14_DAYS.title}. ${KEEP_14_DAYS.body}` : '',
    finish ? richText(FINISH(phone)) : '',
    richText(STUCK),
    '— The Backbeat team',
  ].filter(Boolean).join('\n\n');

  return { subject, html, text };
}

export function youreSetEmail(firstName: string): { subject: string; html: string; text: string } {
  const subject = 'You’re set — here’s how the beta works';
  const hi = firstName ? `You’re set, ${firstName}.` : 'You’re set.';
  const html = shell(subject, [
    `<h1 style="margin:0 0 8px;font-size:28px;line-height:1.15">${esc(hi)}</h1>`,
    `<p style="margin:0 0 16px;font-size:17px;color:${C.soft}">${esc(DONE_INTRO)}</p>`,
    `<ol style="margin:0 0 16px;padding-left:24px">${DONE_NEXT.map((r) => `<li style="margin:0 0 8px">${richHtml(r)}</li>`).join('')}</ol>`,
    card(
      `<div style="font-size:22px;font-weight:700;margin:0 0 8px">${esc(FEEDBACK_TITLE)}</div>${para(FEEDBACK_BODY)}<p style="margin:0;font-size:15px;color:${C.soft}">${esc(FEEDBACK_REPLIES)}</p>`,
      `border:2px solid ${C.fairway};border-radius:16px`,
    ),
    card(`<strong>${esc(SAVE_CONTACT.title)}</strong><p style="margin:4px 0 0">${richHtml(SAVE_CONTACT.rich)}</p>`, `background:${C.well};border:none`),
  ].join('\n'));
  const text = [
    hi,
    DONE_INTRO,
    DONE_NEXT.map((r, i) => `${i + 1}. ${richText(r)}`).join('\n'),
    `${FEEDBACK_TITLE}\n${richText(FEEDBACK_BODY)}\n${FEEDBACK_REPLIES}`,
    `${SAVE_CONTACT.title}: ${richText(SAVE_CONTACT.rich)}`,
    '— The Backbeat team',
  ].join('\n\n');
  return { subject, html, text };
}
