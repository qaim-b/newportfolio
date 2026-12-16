import Image from 'next/image';
import { projects } from '@/content/site';
import type { Project } from '@/content/types';
import ProjectLinks from './ProjectLinks';
import Section from './Section';

function withoutFinalStop(text: string) {
  return text.replace(/\.\s*$/, '');
}

/** "My part: …. Result: …." from whichever of those facts are filled in. */
function factLine(project: Project) {
  const facts: [string, string | undefined][] = [
    ['My part', project.role],
    ['Users', project.users],
    ['Result', project.result],
    ['Paper', project.paper],
  ];
  return facts
    .filter((fact): fact is [string, string] => Boolean(fact[1]))
    .map(([label, text]) => `${label}: ${withoutFinalStop(text)}.`)
    .join(' ');
}

function FeaturedProject({ project }: { project: Project }) {
  const facts = factLine(project);
  return (
    <article className="flex flex-wrap items-start gap-x-8 gap-y-4">
      {project.image ? (
        <div className="relative aspect-[4/3] w-[240px] flex-[0_1_240px] overflow-hidden rounded bg-slot">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="240px"
            className="object-contain"
          />
        </div>
      ) : null}
      <div className="flex min-w-0 max-w-measure flex-[1_1_420px] flex-col gap-2">
        <h3 className="text-xl font-semibold leading-[1.35] text-navy">{project.title ?? project.name}</h3>
        <p>{project.summary}</p>
        {project.stack ? <p className="text-[15px] text-muted">{project.stack}</p> : null}
        {facts ? <p className="text-[15px]">{facts}</p> : null}
        {project.links.length > 0 ? <ProjectLinks links={project.links} project={project.name} /> : null}
      </div>
    </article>
  );
}

function SmallerProject({ project }: { project: Project }) {
  return (
    <p>
      <strong>{project.name}.</strong> {project.summary}
      {project.links.length > 0 ? (
        <>
          {' '}
          <ProjectLinks links={project.links} project={project.name} inline />
        </>
      ) : null}
    </p>
  );
}

export default function Projects() {
  const shipped = projects.filter((p) => p.status === 'shipped');
  const featured = shipped.filter((p) => p.tier === 'featured');
  const smaller = shipped.filter((p) => p.tier === 'smaller');

  return (
    <Section id="projects" title="Projects">
      <div className="flex flex-col gap-11">
        {featured.map((project) => (
          <FeaturedProject key={project.name} project={project} />
        ))}
        {smaller.length > 0 ? (
          <div className="flex max-w-measure flex-col gap-3.5">
            <h3 className="text-[17px] font-semibold leading-[1.4] text-navy">Smaller projects</h3>
            {smaller.map((project) => (
              <SmallerProject key={project.name} project={project} />
            ))}
          </div>
        ) : null}
      </div>
    </Section>
  );
}
