import { extracurricular } from '@/content/site';
import DatedList, { Entry } from './DatedList';
import EntryPictures from './EntryPictures';
import Rich from './Rich';
import Section from './Section';

/** Committees and volunteer work outside jobs and study. Hidden while empty. */
export default function Extracurricular() {
  if (extracurricular.length === 0) return null;
  return (
    <Section id="extracurricular" title="Extracurricular">
      <DatedList
        rows={extracurricular.map((item) => ({
          key: `${item.period}-${item.title}`,
          label: item.period,
          content: (
            <>
              <Entry title={item.title}>{item.description ? <Rich text={item.description} /> : null}</Entry>
              {item.images?.length ? <EntryPictures images={item.images} /> : null}
            </>
          ),
        }))}
      />
    </Section>
  );
}
