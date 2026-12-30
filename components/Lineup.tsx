import Image from 'next/image';
import type { LineupItem } from '@/content/types';

/**
 * A card for each item, side by side from the medium breakpoint up: a picture,
 * who it suits, the case for it, and what to try first. The link at the bottom
 * is the only one, and it covers the whole card.
 */
export default function Lineup({ items }: { items: LineupItem[] }) {
  return (
    <ul role="list" className="grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.slug} className="group relative flex flex-col gap-4">
          <div className="overflow-hidden rounded border border-rule bg-slot">
            <Image
              src={item.image.src}
              width={item.image.width}
              height={item.image.height}
              alt={item.image.alt}
              sizes="(min-width: 1100px) 335px, (min-width: 768px) 31vw, 100vw"
              className="block h-auto w-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
            />
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <h3 className="font-display text-[21px] font-bold leading-[1.35] text-navy">{item.name}</h3>
            <p className="font-medium leading-[1.45] text-navy">{item.suits}</p>
            <p>{item.pitch}</p>
            <div className="mt-auto flex flex-col gap-2 pt-1 text-[15px]">
              <p className="text-muted">
                <span className="font-medium text-navy">Try first:</span> {item.tryFirst}
              </p>
              <p>
                <a href={`/projects/${item.slug}`} className="font-medium after:absolute after:inset-0 after:content-['']">
                  Open the {item.name}
                </a>
              </p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
