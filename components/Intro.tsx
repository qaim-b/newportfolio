import Image from 'next/image';
import { profile } from '@/content/site';

/** Photo with caption, name, the one-line focus, a short bio and contact links. */
export default function Intro() {
  const { portrait } = profile;
  return (
    <section
      aria-labelledby="intro-name"
      className="flex flex-wrap items-start gap-x-12 gap-y-8 pb-16 pt-8"
    >
      <figure className="min-w-0 flex-[0_1_300px]">
        <Image
          src={portrait.src}
          width={portrait.width}
          height={portrait.height}
          alt={portrait.alt}
          priority
          sizes="300px"
          className="block aspect-[4/5] w-full rounded object-cover"
        />
        <figcaption className="mt-2.5 text-sm leading-normal text-muted">{portrait.caption}</figcaption>
      </figure>

      <div className="flex min-w-0 max-w-[640px] flex-[1_1_480px] flex-col gap-5">
        <h1
          id="intro-name"
          className="text-[clamp(40px,5vw,56px)] font-semibold leading-[1.05] tracking-[-0.02em] text-navy"
        >
          {profile.name}
        </h1>
        <p className="text-[20px] leading-[1.45] text-navy sm:text-[22px]">{profile.lead}</p>
        {profile.bio.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
        <ul role="list" className="flex flex-wrap gap-x-6 gap-y-2 pt-1 font-medium">
          {profile.contact.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
