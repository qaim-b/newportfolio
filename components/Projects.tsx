import Image from 'next/image';
import { projects } from '@/content/site';
import type { LabelledResult, Project, ProjectVideo as Video } from '@/content/types';
import ProjectLinks from './ProjectLinks';
import ProjectVideo from './ProjectVideo';
import Section from './Section';

function withoutFinalStop(text: string) {
  return text.replace(/\.\s*$/, '');
}

/** "My part: …. Result: …." from whichever of those facts are filled in. */
function factLine(project: Project) {
  const facts: [string, string | undefined][] = [
    ['My part', project.role],
    ['Users', project.users],
    ['Result', typeof project.result === 'string' ? project.result : undefined],
    ['Paper', project.paper],
  ];
  return facts
    .filter((fact): fact is [string, string] => Boolean(fact[1]))
    .map(([label, text]) => `${label}: ${withoutFinalStop(text)}.`)
    .join(' ');
}

/** Several labelled results, laid out like the Skills list. */
function ResultList({ results }: { results: LabelledResult[] }) {
  return (
    <dl className="flex flex-col gap-2.5 pt-1 text-[15px] sm:gap-1.5">
      {results.map((r) => (
        <div key={r.label} className="grid grid-cols-1 gap-x-5 sm:grid-cols-[132px_minmax(0,1fr)]">
          <dt className="font-semibold text-navy">{r.label}</dt>
          <dd>{r.text}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProjectTitle({ project }: { project: Project }) {
  return <h3 className="text-xl font-semibold leading-[1.35] text-navy">{project.title ?? project.name}</h3>;
}

/** Summary, stack, facts and links: the text of a featured project under its title. */
function ProjectDetails({ project }: { project: Project }) {
  const facts = factLine(project);
  return (
    <>
      <p>{project.summary}</p>
      {project.stack ? <p className="text-[15px] text-muted">{project.stack}</p> : null}
      {facts ? <p className="text-[15px]">{facts}</p> : null}
      {Array.isArray(project.result) ? <ResultList results={project.result} /> : null}
      {project.links.length > 0 ? <ProjectLinks links={project.links} project={project.name} /> : null}
    </>
  );
}

/** A project with a demo clip: its title, the clip across the page, then the text. */
function VideoProject({ project, video }: { project: Project; video: Video }) {
  return (
    <article className="flex flex-col gap-4">
      <div className="max-w-measure">
        <ProjectTitle project={project} />
      </div>
      <ProjectVideo video={video} />
      <div className="flex min-w-0 max-w-measure flex-col gap-2 pt-1">
        <ProjectDetails project={project} />
      </div>
    </article>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  if (project.video) return <VideoProject project={project} video={project.video} />;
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
        <ProjectTitle project={project} />
        <ProjectDetails project={project} />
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
