'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export type NavItem = { href: string; label: string };

/** The home-page section a nav item points to (`/#goals` → `goals`), or null for a page. */
function sectionId(href: string): string | null {
  return href.startsWith('/#') ? href.slice(2) : null;
}

/**
 * Which nav item the reader is on: the page for /clubs and /support, and on the home page the
 * section under the header as they scroll (nothing between them). A beta tester got lost
 * scrolling the home page with no sign of where they were (2026-12-12).
 */
function useCurrent(items: NavItem[]): string | null {
  const pathname = usePathname();
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== '/') return;
    const ids = items.map((i) => sectionId(i.href)).filter((id): id is string => !!id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const update = () => {
      // The section under a line a little below the sticky header; none between them.
      const line = 140;
      const hit = els.find((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= line && r.bottom > line;
      });
      setSection(hit?.id ?? null);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname, items]);

  if (pathname === '/') return section ? `/#${section}` : null;
  return items.find((i) => !sectionId(i.href) && (pathname === i.href || pathname.startsWith(`${i.href}/`)))?.href ?? null;
}

/** Desktop: the nav row beside the lockup. */
export function MainNav({ items }: { items: NavItem[] }) {
  const current = useCurrent(items);
  return (
    <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.href === current ? 'location' : undefined}
          className="nav-link text-[1.0625rem]"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

/** Phones and tablets: the second header row, which scrolls sideways and keeps the current item in view. */
export function SectionsNav({ items, signInHref }: { items: NavItem[]; signInHref: string }) {
  const current = useCurrent(items);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!current) return;
    const nav = ref.current;
    const el = nav?.querySelector<HTMLElement>('[aria-current]');
    if (!nav || !el) return;
    const left = el.offsetLeft - nav.offsetLeft;
    if (left < nav.scrollLeft || left + el.offsetWidth > nav.scrollLeft + nav.clientWidth) {
      nav.scrollTo({ left: left - 20, behavior: 'smooth' });
    }
  }, [current]);

  return (
    <nav ref={ref} aria-label="Sections" className="nav-scroller flex gap-6 overflow-x-auto border-t border-stone py-2.5 pl-5 pr-10 md:pl-8 lg:hidden">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={item.href === current ? 'location' : undefined}
          className="nav-link whitespace-nowrap text-base"
        >
          {item.label}
        </Link>
      ))}
      <a href={signInHref} className="nav-link whitespace-nowrap text-base">Sign in</a>
    </nav>
  );
}
