'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState } from 'react';
import type { ProjectImage } from '@/content/types';
import type { WatchScene } from './watchScene';

export interface WatchViewerProps {
  /** The 3D model, a .glb file. */
  glb: string;
  /** The JSON file that says how its parts move. */
  info: string;
  /** A still of the watch, shown until the reader opens the 3D one. */
  poster: ProjectImage;
  title: string;
}

type Status = 'closed' | 'loading' | 'open' | 'failed' | 'unsupported';

const messages: Partial<Record<Status, string>> = {
  loading: 'Loading the watch.',
  failed: 'The 3D watch could not be loaded.',
  unsupported: 'This browser cannot show 3D, so here is the picture instead.',
};

const button =
  'min-h-[44px] rounded-lg border-[1.5px] border-navy bg-white px-4 text-[16px] font-semibold text-navy transition-colors duration-150 [@media(hover:hover)]:hover:bg-navy [@media(hover:hover)]:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link active:translate-y-px active:border-link active:bg-link active:text-white aria-pressed:bg-navy aria-pressed:text-white';

/**
 * A watch the reader can turn, zoom and take apart, with hands that show their
 * own local time. It starts as a picture and a button; the 3D code and the
 * model are only downloaded once the button is pressed.
 */
export default function WatchViewer({ glb, info, poster, title }: WatchViewerProps) {
  const frame = useRef<HTMLDivElement>(null);
  const watch = useRef<WatchScene | null>(null);
  const helpId = useId();
  const sliderId = useId();
  const [opened, setOpened] = useState(0); // how many times the button was pressed
  const [status, setStatus] = useState<Status>('closed');
  const [has, setHas] = useState({ parts: false, wrist: false });
  const [apart, setApart] = useState(0);
  const [onWrist, setOnWrist] = useState(false);

  useEffect(() => {
    const el = frame.current;
    if (!opened || !el) return;
    const life = new AbortController();
    setStatus('loading');
    setApart(0);
    setOnWrist(false);
    // The button is about to go, so keyboard readers continue from the watch.
    el.focus({ preventScroll: true });

    (async () => {
      const { openWatch, NoWebGLError } = await import('./watchScene');
      if (life.signal.aborted) return;
      try {
        const scene = await openWatch({
          frame: el,
          glb,
          info,
          signal: life.signal,
          onLost: () => {
            life.abort();
            setStatus('failed');
          },
        });
        watch.current = scene;
        setHas({ parts: scene.hasParts, wrist: scene.hasWrist });
        setStatus('open');
      } catch (error) {
        if (!life.signal.aborted) setStatus(error instanceof NoWebGLError ? 'unsupported' : 'failed');
      }
    })().catch(() => {
      // The 3D code itself did not arrive.
      if (!life.signal.aborted) setStatus('failed');
    });

    return () => {
      life.abort();
      watch.current = null;
    };
  }, [opened, glb, info]);

  const open = status === 'open';
  const message = messages[status];

  return (
    <div className="flex flex-col gap-4">
      <div
        ref={frame}
        role={open ? 'application' : undefined}
        tabIndex={open ? 0 : -1}
        aria-label={open ? `${title}, 3D model` : undefined}
        aria-describedby={open ? helpId : undefined}
        className={`relative w-full select-none overflow-hidden rounded border border-rule bg-slot focus:outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link ${
          open ? 'min-h-[400px]' : ''
        }`}
      >
        <div style={{ aspectRatio: `${poster.width} / ${poster.height}` }}>
          <Image
            src={poster.src}
            width={poster.width}
            height={poster.height}
            alt={open ? '' : poster.alt}
            sizes="(min-width: 1100px) 1060px, 100vw"
            className={`block h-auto w-full ${open ? 'invisible' : ''}`}
          />
        </div>
      </div>

      <div role="status" className={message ? 'text-[15px] text-muted' : 'sr-only'}>
        {message}
      </div>

      {status === 'closed' || status === 'failed' ? (
        <div>
          <button type="button" className={button} onClick={() => setOpened((n) => n + 1)}>
            {status === 'failed' ? 'Try again' : 'Open the 3D watch'}
          </button>
        </div>
      ) : null}

      {open ? (
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex flex-wrap gap-3">
              <button type="button" className={button} onClick={() => watch.current?.look('front')}>
                Front
              </button>
              <button type="button" className={button} onClick={() => watch.current?.look('back')}>
                Back
              </button>
              {has.wrist ? (
                <button
                  type="button"
                  className={button}
                  aria-pressed={onWrist}
                  onClick={() => {
                    watch.current?.setWrist(!onWrist);
                    setOnWrist(!onWrist);
                    setApart(0);
                  }}
                >
                  On a wrist
                </button>
              ) : null}
            </div>
            {has.parts ? (
              <div className="flex min-w-0 flex-[1_1_260px] items-center gap-3">
                <label htmlFor={sliderId} className="shrink-0 text-[16px] font-semibold text-navy">
                  Take apart
                </label>
                <input
                  id={sliderId}
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={apart}
                  aria-valuetext={`${Math.round(apart * 100)} percent apart`}
                  onChange={(e) => {
                    const amount = Number(e.target.value);
                    watch.current?.setApart(amount);
                    setApart(amount);
                    if (amount > 0) setOnWrist(false);
                  }}
                  className="h-11 min-w-0 max-w-[420px] flex-1 cursor-pointer accent-navy"
                />
              </div>
            ) : null}
          </div>
          <p id={helpId} className="max-w-measure text-sm leading-normal text-muted">
            Drag to turn the watch. Click or tap it first, then scroll or pinch to zoom. On a keyboard, use the arrow keys,
            and + and - to zoom. The hands show your local time.
          </p>
        </div>
      ) : null}
    </div>
  );
}
