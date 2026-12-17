import Image from 'next/image';
import { experience } from '@/content/site';
import type { Figure } from '@/content/types';
import DatedList, { Entry } from './DatedList';
import Rich from './Rich';
import Section from './Section';

/** Up to two pictures side by side; on phones they stack. Each opens full size. */
function Pictures({ images }: { images: Figure[] }) {
  return (
    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
      {images.map((image) => (
        <figure key={image.src} className="flex flex-col gap-2">
          <a href={image.src} className="block overflow-hidden rounded border border-rule bg-slot">
            <Image
              src={image.src}
              width={image.width}
              height={image.height}
              alt={image.alt}
              sizes="(min-width: 900px) 360px, (min-width: 640px) 45vw, 100vw"
              className="block h-auto w-full"
            />
          </a>
          <figcaption className="text-sm leading-normal text-muted">{image.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <DatedList
        rows={experience.map((job) => ({
          key: `${job.period}-${job.title}`,
          label: job.period,
          content: (
            <>
              <Entry title={job.title}>{job.description ? <Rich text={job.description} /> : null}</Entry>
              {job.images?.length ? <Pictures images={job.images} /> : null}
            </>
          ),
        }))}
      />
    </Section>
  );
}
