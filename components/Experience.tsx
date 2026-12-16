import { experience } from '@/content/site';
import DatedList, { Entry } from './DatedList';
import Section from './Section';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <DatedList
        rows={experience.map((job) => ({
          key: job.title,
          label: job.period,
          content: <Entry title={job.title}>{job.description}</Entry>,
        }))}
      />
    </Section>
  );
}
