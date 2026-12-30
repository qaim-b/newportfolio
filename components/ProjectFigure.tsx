import Image from 'next/image';
import type { Figure, FigureLabel } from '@/content/types';

/** White halo so a label reads on any part of the picture. */
const halo = '0 0 2px #fff, 0 0 3px #fff, 0 0 5px #fff';
/** The same for the leader line, so it shows on dark and shiny parts too. */
const lineHalo = '0 0 0 1px rgba(255, 255, 255, 0.75)';

/**
 * A label and its leader line. The line runs from the labelled point to the
 * text. The alt text already says what the labels say, so these are hidden
 * from screen readers. Phones skip them: at that width they would crowd the
 * picture, and the caption names the same things.
 */
function Label({ label }: { label: FigureLabel }) {
  const left = label.side === 'left' ? label.x - label.lead : label.x;
  return (
    <div aria-hidden="true" className="hidden sm:block">
      <span
        className="pointer-events-none absolute h-px bg-navy"
        style={{ left: `${left}%`, top: `${label.y}%`, width: `${label.lead}%`, boxShadow: lineHalo }}
      />
      <span
        className="pointer-events-none absolute whitespace-nowrap text-sm font-semibold leading-none text-navy"
        style={{
          top: `${label.y}%`,
          ...(label.side === 'left'
            ? { right: `${100 - left}%`, transform: 'translate(-6px, -50%)' }
            : { left: `${label.x + label.lead}%`, transform: 'translate(6px, -50%)' }),
          textShadow: halo,
        }}
      >
        {label.text}
      </span>
    </div>
  );
}

/** A screenshot, photo or plot across the page, with its caption under it. */
export default function ProjectFigure({ figure }: { figure: Figure }) {
  return (
    <figure className="flex flex-col gap-2.5">
      <div className="relative overflow-hidden rounded border border-rule bg-slot">
        {/* The picture opens full size, for plots too small to read on a phone. */}
        <a href={figure.src} className="block">
          <Image
            src={figure.src}
            width={figure.width}
            height={figure.height}
            alt={figure.alt}
            sizes="(min-width: 1100px) 1060px, 100vw"
            className="block h-auto w-full"
          />
        </a>
        {figure.labels?.map((label) => <Label key={label.text} label={label} />)}
      </div>
      <figcaption className="max-w-measure text-sm leading-normal text-muted">{figure.caption}</figcaption>
    </figure>
  );
}
