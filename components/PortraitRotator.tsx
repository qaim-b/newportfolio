'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { Portrait } from '@/content/types';

/** How long each photo stays before the next one fades in. */
const HOLD_MS = 30_000;

/**
 * The intro photos, stacked, one shown at a time. Every 30 seconds the next one
 * fades in, then it loops back to the first. With reduced motion, or with a
 * single photo, the first one just stays.
 */
export default function PortraitRotator({ portraits }: { portraits: Portrait[] }) {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (portraits.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setShown((i) => (i + 1) % portraits.length), HOLD_MS);
    return () => window.clearInterval(timer);
  }, [portraits.length]);

  return (
    <figure className="min-w-0 flex-[0_1_300px]">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded">
        {portraits.map((portrait, i) => (
          <Image
            key={portrait.src}
            src={portrait.src}
            width={portrait.width}
            height={portrait.height}
            alt={i === shown ? portrait.alt : ''}
            aria-hidden={i === shown ? undefined : true}
            priority={i === 0}
            sizes="300px"
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
              i === shown ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
      </div>
      <figcaption className="mt-2.5 text-sm leading-normal text-muted">{portraits[shown].caption}</figcaption>
    </figure>
  );
}
