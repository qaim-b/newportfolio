'use client';

import { useEffect, useId, useRef, useState } from 'react';
import type { ProjectVideo as Video } from '@/content/types';

/** Share of the clip that must be on screen for it to play. */
const VISIBLE = 0.2;

/**
 * A silent, looping demo clip that plays while it is on screen and pauses when
 * it scrolls away. Playback starts from script, after the reduced-motion
 * check: with reduced motion the clip never starts on its own and shows its
 * poster with the player controls instead. Clicking the playing clip opens
 * `video.href`; the same link is in the project's links for keyboard and
 * screen-reader users.
 */
export default function ProjectVideo({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  const captionId = useId();
  // True when the viewer drives playback: reduced motion, or the browser refused to autoplay.
  const [manual, setManual] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // React does not always reflect `muted` onto the element; browsers only autoplay muted video.
    el.muted = true;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observer: IntersectionObserver | null = null;

    const stopAuto = () => {
      observer?.disconnect();
      observer = null;
      el.pause();
      setManual(true);
    };

    const startAuto = () => {
      setManual(false);
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.intersectionRatio >= VISIBLE) {
            el.play().catch((e: DOMException) => {
              // AbortError only means a pause came first; NotAllowedError is a refusal.
              if (e.name === 'NotAllowedError') stopAuto();
            });
          } else {
            el.pause();
          }
        },
        { threshold: [0, VISIBLE] },
      );
      observer.observe(el);
    };

    const apply = () => {
      observer?.disconnect();
      observer = null;
      if (reduce.matches) stopAuto();
      else startAuto();
    };

    apply();
    reduce.addEventListener('change', apply);
    return () => {
      reduce.removeEventListener('change', apply);
      observer?.disconnect();
    };
  }, []);

  return (
    <figure className="flex flex-col gap-2.5">
      <div className="relative overflow-hidden rounded border border-rule bg-slot">
        <video
          ref={ref}
          muted
          loop
          playsInline
          preload="metadata"
          poster={video.poster}
          width={video.width}
          height={video.height}
          controls={manual}
          aria-describedby={captionId}
          className="block h-auto w-full"
          style={{ aspectRatio: `${video.width} / ${video.height}` }}
        >
          <source src={video.webm} type='video/webm; codecs="vp9"' />
          <source src={video.mp4} type="video/mp4" />
        </video>
        {video.href && !manual ? (
          <a
            href={video.href}
            tabIndex={-1}
            aria-hidden="true"
            className="absolute inset-0"
          />
        ) : null}
      </div>
      <figcaption id={captionId} className="max-w-measure text-sm leading-normal text-muted">
        {video.caption}
      </figcaption>
    </figure>
  );
}
