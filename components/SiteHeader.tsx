'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';

/** Space kept under the sticky header when a section is scrolled to (matches Section's scroll margin). */
const OFFSET = 96;

/**
 * Sticky top bar. On the home page the link for the section you're reading is
 * marked: the last section whose top has passed just under the bar.
 * On phones the links scroll sideways instead of wrapping.
 */
export default function SiteHeader() {
  const onHome = usePathname() === '/';
  const [current, setCurrent] = useState<string | null>(null);
  const list = useRef<HTMLUListElement>(null);

  // On phones the links scroll sideways: keep the current one in view.
  useEffect(() => {
    const ul = list.current;
    const link = ul?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!ul || !link || ul.scrollWidth <= ul.clientWidth) return;
    const left = link.offsetLeft - (ul.clientWidth - link.offsetWidth) / 2;
    ul.scrollTo({ left: Math.max(0, left), behavior: 'smooth' });
  }, [current]);

  useEffect(() => {
    if (!onHome) return;
    const ids = site.nav.map((item) => item.href.split('#')[1]).filter(Boolean);
    let frame = 0;
    const update = () => {
      frame = 0;
      let active: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= OFFSET + 8) active = id;
      }
      // At the very bottom, the last section counts even if it never reaches the top.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        active = ids[ids.length - 1] ?? active;
      }
      setCurrent(active);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [onHome]);

  return (
    <header className="sticky top-0 z-20 -mx-[clamp(20px,4vw,40px)] border-b border-rule bg-white px-[clamp(20px,4vw,40px)]">
      <a
        href="#main"
        className="sr-only bg-white px-3 py-2 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
      >
        Skip to content
      </a>
      <nav aria-label="Main">
        <ul
          ref={list}
          role="list"
          className="-mx-1 flex gap-x-6 overflow-x-auto whitespace-nowrap px-1 py-4 text-[15px] font-medium [scrollbar-width:none] sm:justify-end sm:py-5 [&::-webkit-scrollbar]:hidden"
        >
          {site.nav.map((item) => {
            const active = onHome && current !== null && item.href.endsWith(`#${current}`);
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  aria-current={active ? 'location' : undefined}
                  className={`text-navy underline-offset-[6px] hover:underline ${
                    active ? 'underline decoration-2' : 'no-underline'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
