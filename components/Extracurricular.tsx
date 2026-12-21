import { extracurricular } from '@/content/site';
import { LogoRow } from './DatedList';
import EntryPictures from './EntryPictures';
import Rich from './Rich';
import Section from './Section';

/** Committees and volunteer work outside jobs and study. Hidden while empty. */
export default function Extracurricular() {
  if (extracurricular.length === 0) return null;
  return (
    <Section id="extracurricular" title="Extracurricular">
      <ul role="list" className="flex max-w-[900px] flex-col gap-8">
        {extracurricular.map((item) => (
          <LogoRow key={`${item.period}-${item.title}`} logo={item.logo} title={item.title} period={item.period}>
            {item.description ? (
              <p>
                <Rich text={item.description} />
              </p>
            ) : null}
            {item.images?.length ? <EntryPictures images={item.images} /> : null}
          </LogoRow>
        ))}
      </ul>
    </Section>
  );
}
