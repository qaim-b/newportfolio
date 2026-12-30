'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import type { ProjectImage, WatchTourStop } from '@/content/types';
import type { WatchScene } from './watchScene';
import type { WatchReading } from './watchWorks';

export interface WatchViewerProps {
  /** The 3D model, a .glb file. */
  glb: string;
  /** The JSON file that says how its parts move. */
  info: string;
  /** A still of the watch, shown until the reader opens the 3D one. */
  poster: ProjectImage;
  title: string;
  tour?: WatchTourStop[];
}

type Status = 'closed' | 'loading' | 'open' | 'failed' | 'unsupported';

const messages: Partial<Record<Status, string>> = {
  loading: 'Loading the watch.',
  failed: 'The 3D watch could not be loaded.',
  unsupported: 'This browser cannot show 3D, so here is the picture instead.',
};

const NOTHING: WatchScene['has'] = {
  parts: false,
  wrist: false,
  chrono: false,
  gmt: false,
  cover: false,
  beat: false,
  lume: false,
};

const button =
  'min-h-[44px] rounded-lg border-[1.5px] border-navy bg-white px-4 text-[16px] font-semibold text-navy transition-colors duration-150 [@media(hover:hover)]:hover:bg-navy [@media(hover:hover)]:hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-link active:translate-y-px active:border-link active:bg-link active:text-white aria-pressed:bg-navy aria-pressed:text-white disabled:cursor-default disabled:border-rule disabled:bg-white disabled:text-muted';

function Reading({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="text-[15px] text-muted">{label}</dt>
      <dd className="text-[19px] font-semibold tabular-nums text-navy">{children}</dd>
    </div>
  );
}

/**
 * A watch the reader can turn, zoom and take apart, with hands that show their
 * own local time and, where the watch has them, a chronograph or a second time
 * zone that work as on the real one. It starts as a picture and a button; the
 * 3D code and the model are only downloaded once the button is pressed.
 */
export default function WatchViewer({ glb, info, poster, title, tour = [] }: WatchViewerProps) {
  const frame = useRef<HTMLDivElement>(null);
  const watch = useRef<WatchScene | null>(null);
  const sound = useRef<ReturnType<(typeof import('./watchSound'))['openSound']> | null>(null);
  const tourCard = useRef<HTMLElement>(null);
  const walked = useRef(false);
  const helpId = useId();
  const sliderId = useId();
  const [opened, setOpened] = useState(0); // how many times the button was pressed
  const [status, setStatus] = useState<Status>('closed');
  const [has, setHas] = useState(NOTHING);
  const [reading, setReading] = useState<WatchReading | null>(null);
  const [apart, setApart] = useState(0);
  const [onWrist, setOnWrist] = useState(false);
  const [wristFailed, setWristFailed] = useState(false);
  const [coverOff, setCoverOff] = useState(false);
  const [slow, setSlow] = useState(false);
  const [dark, setDark] = useState(false);
  const [audible, setAudible] = useState(false);
  const [stop, setStop] = useState<number | null>(null);

  useEffect(() => {
    const el = frame.current;
    if (!opened || !el) return;
    const life = new AbortController();
    setStatus('loading');
    setApart(0);
    setOnWrist(false);
    setCoverOff(false);
    setSlow(false);
    setDark(false);
    setStop(null);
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
          onReading: setReading,
          onSound: (kind) => sound.current?.play(kind),
        });
        watch.current = scene;
        setHas(scene.has);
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
      void sound.current?.close();
      sound.current = null;
      setAudible(false);
    };
  }, [opened, glb, info]);

  const open = status === 'open';
  const message = messages[status];

  const changeSlow = (on: boolean) => {
    watch.current?.setSlow(on);
    setSlow(on);
  };
  const changeDark = (on: boolean) => {
    watch.current?.setDark(on);
    setDark(on);
  };
  const changeSound = async () => {
    const on = !audible;
    setAudible(on);
    if (on && !sound.current) sound.current = (await import('./watchSound')).openSound();
    await (on ? sound.current?.on() : sound.current?.off());
  };
  // A button in the tour that was just pressed can disappear; the focus then goes to the next useful one.
  useEffect(() => {
    if (!walked.current) return;
    walked.current = false;
    const now = document.activeElement as HTMLButtonElement | null;
    if (now === null || now === document.body || now.disabled) {
      tourCard.current?.querySelector<HTMLElement>('[data-lead]')?.focus({ preventScroll: true });
    }
  }, [stop]);

  /** Ends the tour; anything else the reader presses does the same. */
  const endTour = () => {
    if (stop === null) return;
    setStop(null);
    changeSlow(false);
    changeDark(false);
  };
  const visit = (index: number) => {
    const next = tour[index];
    walked.current = true;
    setStop(index);
    setApart(0);
    setOnWrist(false);
    watch.current?.visit(next);
    changeSlow(Boolean(next.run?.includes('slow')));
    changeDark(Boolean(next.run?.includes('dark')));
  };
  const look = (side: 'front' | 'back') => {
    endTour();
    watch.current?.look(side);
  };
  const changeWrist = async () => {
    endTour();
    const on = !onWrist;
    setOnWrist(on);
    setApart(0);
    setWristFailed(false);
    try {
      await watch.current?.setWrist(on);
    } catch {
      setOnWrist(false);
      setWristFailed(true);
    }
  };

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

      <div role="status" className={message || wristFailed ? 'text-[15px] text-muted' : 'sr-only'}>
        {message ?? (wristFailed ? 'The wrist could not be loaded.' : '')}
      </div>

      {status === 'closed' || status === 'failed' ? (
        <div>
          <button type="button" className={button} onClick={() => setOpened((n) => n + 1)}>
            {status === 'failed' ? 'Try again' : 'Open the 3D watch'}
          </button>
        </div>
      ) : null}

      {open && tour.length > 0 ? (
        <section ref={tourCard} aria-label="Tour of the details" className="rounded border border-rule bg-white p-4 sm:p-5">
          {stop === null ? (
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
              <p className="max-w-measure">
                {tour.length} close-ups of what makes this watch cost what it does.
              </p>
              <button data-lead type="button" className={button} onClick={() => visit(0)}>
                Look closer
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div aria-live="polite" className="flex max-w-measure flex-col gap-1.5 sm:min-h-[132px]">
                <p className="text-[15px] text-muted">
                  {stop + 1} of {tour.length}
                </p>
                <h3 className="font-display text-[21px] font-bold leading-[1.35] text-navy">{tour[stop].heading}</h3>
                <p>{tour[stop].text}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button type="button" className={button} disabled={stop === 0} onClick={() => visit(stop - 1)}>
                  Previous
                </button>
                {stop < tour.length - 1 ? (
                  <button data-lead type="button" className={button} onClick={() => visit(stop + 1)}>
                    Next
                  </button>
                ) : null}
                <button
                  data-lead={stop === tour.length - 1 ? '' : undefined}
                  type="button"
                  className={button}
                  onClick={() => {
                    walked.current = true;
                    endTour();
                    watch.current?.visit(null);
                    watch.current?.look('front');
                  }}
                >
                  Whole watch
                </button>
              </div>
            </div>
          )}
        </section>
      ) : null}

      {open ? (
        <div className="flex flex-col gap-4">
          {has.chrono ? (
            <div role="group" aria-label="Chronograph" className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex gap-3">
                <button type="button" className={button} onClick={() => watch.current?.press('start')}>
                  {reading?.running ? 'Stop' : 'Start'}
                </button>
                <button type="button" className={button} onClick={() => watch.current?.press('reset')}>
                  Reset
                </button>
              </div>
              <dl className="flex flex-wrap gap-x-6 gap-y-1">
                <Reading label="Chronograph">{reading?.elapsed}</Reading>
              </dl>
            </div>
          ) : null}

          {has.gmt ? (
            <div role="group" aria-label="Time zones" className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <div className="flex flex-wrap gap-3">
                <button type="button" className={button} onClick={() => watch.current?.jumpHour(-1)}>
                  Hour hand −1
                </button>
                <button type="button" className={button} onClick={() => watch.current?.jumpHour(1)}>
                  Hour hand +1
                </button>
                <button
                  type="button"
                  className={button}
                  aria-label="Turn the bezel one click to the left"
                  onClick={() => watch.current?.turnBezel(-1)}
                >
                  ↺ Bezel
                </button>
                <button
                  type="button"
                  className={button}
                  aria-label="Turn the bezel one click to the right"
                  onClick={() => watch.current?.turnBezel(1)}
                >
                  Bezel ↻
                </button>
              </div>
              <dl className="flex flex-wrap gap-x-6 gap-y-1">
                <Reading label="Here">{reading?.here}</Reading>
                <Reading label="Home">{reading?.home}</Reading>
                <Reading label="On the bezel">{reading?.bezel}</Reading>
              </dl>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="flex flex-wrap gap-3">
              <button type="button" className={button} onClick={() => look('front')}>
                Front
              </button>
              <button type="button" className={button} onClick={() => look('back')}>
                Back
              </button>
              {has.cover ? (
                <button
                  type="button"
                  className={button}
                  aria-pressed={coverOff}
                  onClick={() => {
                    endTour();
                    watch.current?.setCover(!coverOff);
                    setCoverOff(!coverOff);
                    setApart(0);
                    setOnWrist(false);
                  }}
                >
                  Case back off
                </button>
              ) : null}
              {has.wrist ? (
                <button type="button" className={button} aria-pressed={onWrist} onClick={() => void changeWrist()}>
                  On a wrist
                </button>
              ) : null}
              {has.beat ? (
                <button type="button" className={button} aria-pressed={slow} onClick={() => changeSlow(!slow)}>
                  Slow motion
                </button>
              ) : null}
              {has.lume ? (
                <button type="button" className={button} aria-pressed={dark} onClick={() => changeDark(!dark)}>
                  Lights off
                </button>
              ) : null}
              {has.beat ? (
                <button type="button" className={button} aria-pressed={audible} onClick={() => void changeSound()}>
                  Sound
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
                    endTour();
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
            {has.chrono ? ' You can also press the two pushers on the watch itself.' : ''}
            {has.gmt ? ' You can also tap the bezel or the crown on the watch itself.' : ''}
          </p>
        </div>
      ) : null}
    </div>
  );
}
