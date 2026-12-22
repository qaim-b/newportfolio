import { news } from '@/content/site';
import DatedList from './DatedList';
import Rich from './Rich';
import Subsection from './Subsection';

/** Part of Projects: dated news, newest first. */
export default function News() {
  if (news.length === 0) return null;
  return (
    <Subsection id="news" title="News">
      <DatedList
        column="narrow"
        spacing="tight"
        rows={news.map((item, i) => ({
          key: `${i}-${item.date}`,
          label: item.date,
          content: (
            <p>
              <Rich text={item.text} />
            </p>
          ),
        }))}
      />
    </Subsection>
  );
}
