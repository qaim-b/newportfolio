import { experience } from '@/content/site';
import { LogoRow } from './DatedList';
import EntryPictures from './EntryPictures';
import Rich from './Rich';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <ul role="list" className="flex max-w-[900px] flex-col gap-8">
        {experience.map((job) => (
          <LogoRow key={`${job.period}-${job.title}`} logo={job.logo} title={job.title} period={job.period}>
            {job.description ? (
              <p>
                <Rich text={job.description} />
              </p>
            ) : null}
            {job.images?.length ? <EntryPictures images={job.images} /> : null}
          </LogoRow>
        ))}
      </ul>
    </Section>
  );
}
