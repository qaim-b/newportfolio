import { skills } from '@/content/site';
import Rich from './Rich';
import Section from './Section';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <dl className="flex max-w-[900px] flex-col gap-4 sm:gap-3.5">
        {skills.map((skill) => (
          <div key={skill.area} className="grid grid-cols-1 gap-x-6 sm:grid-cols-[140px_minmax(0,1fr)]">
            <dt className="font-semibold text-navy">{skill.area}</dt>
            <dd>
              <Rich text={skill.text} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
