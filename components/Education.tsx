import { education, papers } from '@/content/site';
import { LogoRow } from './DatedList';
import Section from './Section';

/** Degrees, then papers. The heading mentions papers only once there is one. */
export default function Education() {
  return (
    <Section id="education" title={papers.length > 0 ? 'Education and papers' : 'Education'}>
      <ul role="list" className="flex max-w-[900px] flex-col gap-8">
        {education.map((degree) => (
          <LogoRow key={degree.title} logo={degree.logo} title={degree.title} period={degree.period}>
            {degree.description ? <p>{degree.description}</p> : null}
          </LogoRow>
        ))}
        {papers.map((paper) => (
          <LogoRow
            key={paper.title}
            title={paper.href ? <a href={paper.href}>{paper.title}</a> : paper.title}
            period={paper.year}
          >
            <p>
              {paper.authors}. {paper.venue}.{paper.notes ? ` ${paper.notes}` : null}
            </p>
          </LogoRow>
        ))}
      </ul>
    </Section>
  );
}
