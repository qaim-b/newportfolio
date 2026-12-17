import Image from 'next/image';
import type { Figure } from '@/content/types';

/**
 * Photos or figures under an Experience or Extracurricular entry: two side by
 * side from the small breakpoint up (three in a row when there are three),
 * stacked on phones. Each opens full size.
 */
export default function EntryPictures({ images }: { images: Figure[] }) {
  return (
    <div className={`mt-3 grid grid-cols-1 items-start gap-4 ${images.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'}`}>
      {images.map((image) => (
        <figure key={image.src} className="flex flex-col gap-2">
          <a href={image.src} className="block overflow-hidden rounded border border-rule bg-slot">
            <Image
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              sizes={images.length >= 3 ? '(min-width: 900px) 240px, (min-width: 640px) 30vw, 100vw' : '(min-width: 900px) 360px, (min-width: 640px) 45vw, 100vw'}
              className="block h-auto w-full"
            />
          </a>
          <figcaption className="text-sm leading-normal text-muted">{image.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
