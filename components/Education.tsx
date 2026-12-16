import { education, papers } from '@/content/site';
import DatedList, { Entry, type DatedRow } from './DatedList';
import Section from './Section';

/** Degrees, then papers. The heading mentions papers only once there is one. */
export default function Education() {
  const rows: DatedRow[] = [
    ...education.map((degree) => ({
      key: degree.title,
      label: degree.period,
      content: <Entry title={degree.title}>{degree.description}</Entry>,
    })),
    ...papers.map((paper) => ({
      key: paper.title,
      label: paper.year,
      content: (
        <Entry title={paper.href ? <a href={paper.href}>{paper.title}</a> : paper.title}>
          {paper.authors}. {paper.venue}.{paper.notes ? ` ${paper.notes}` : null}
        </Entry>
      ),
    })),
  ];

  return (
    <Section id="education" title={papers.length > 0 ? 'Education and papers' : 'Education'}>
      <DatedList rows={rows} />
    </Section>
  );
}
