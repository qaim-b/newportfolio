import { experience } from '@/content/site';
import DatedList, { Entry } from './DatedList';
import EntryPictures from './EntryPictures';
import Rich from './Rich';
import Section from './Section';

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
              {job.images?.length ? <EntryPictures images={job.images} /> : null}
            </>
          ),
        }))}
      />
    </Section>
  );
}
