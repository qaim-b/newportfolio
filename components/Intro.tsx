import { profile } from '@/content/site';
import ContactButtons from './ContactButtons';
import PortraitRotator from './PortraitRotator';
import Rich from './Rich';

/** Photos (taking turns) with caption, name, contact buttons and a two-paragraph bio. */
export default function Intro() {
  return (
    <section
      aria-labelledby="intro-name"
      className="flex flex-wrap items-start gap-x-12 gap-y-8 pb-16 pt-8"
    >
      <PortraitRotator portraits={profile.portraits} />

      <div className="flex min-w-0 max-w-[640px] flex-[1_1_480px] flex-col gap-5">
        <h1
          id="intro-name"
          className="font-display text-[clamp(44px,5.6vw,62px)] font-bold leading-[1.05] tracking-[-0.015em] text-navy"
        >
          {profile.name}
        </h1>
        <ContactButtons links={profile.contact} />
        {profile.bio.map((paragraph, i) => (
          <p key={i} className="text-[18px] leading-[1.65]">
            <Rich text={paragraph} />
          </p>
        ))}
      </div>
    </section>
  );
}
