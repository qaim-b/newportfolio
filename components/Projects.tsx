import Image from 'next/image';
import { projects } from '@/content/site';
import type { Project, ProjectVideo as Video } from '@/content/types';
import { entryLinks, factLine, hasPage, isListed, projectPath } from '@/lib/projects';
import BuildingNow from './BuildingNow';
import News from './News';
import ProjectLinks from './ProjectLinks';
import ProjectVideo from './ProjectVideo';
import Section from './Section';
import Subsection from './Subsection';

/** The title, after its number in the list, links to the project's page when there is one. */
function ProjectTitle({ project, n }: { project: Project; n: number }) {
  const title = project.title ?? project.name;
  return (
    <h3 className="font-display text-[22px] font-bold leading-[1.35] text-navy">
      <span className="tabular-nums">{n}.</span>{' '}
      {hasPage(project) ? (
        <a href={projectPath(project)} className="text-navy no-underline hover:underline">
          {title}
        </a>
      ) : (
        title
      )}
    </h3>
  );
}

/** Summary, stack, facts and links: the text of a featured project under its title. */
function ProjectDetails({ project }: { project: Project }) {
  const facts = factLine(project);
  const links = entryLinks(project);
  return (
    <>
      <p>{project.summary}</p>
      {project.stack ? <p className="text-[15px] text-muted">{project.stack}</p> : null}
      {facts ? <p className="text-[15px]">{facts}</p> : null}
      {links.length > 0 ? <ProjectLinks links={links} project={project.name} /> : null}
    </>
  );
}

/**
 * A project with a demo clip: its title, the clip across the page, then the
 * text. The clip of a gathering page opens that page.
 */
function VideoProject({ project, video, n }: { project: Project; video: Video; n: number }) {
  const clip = hasPage(project) && project.page.lineup ? { ...video, href: projectPath(project) } : video;
  return (
    <article className="flex flex-col gap-4">
      <div className="max-w-measure">
        <ProjectTitle project={project} n={n} />
      </div>
      <ProjectVideo video={clip} />
      <div className="flex min-w-0 max-w-measure flex-col gap-2 pt-1">
        <ProjectDetails project={project} />
      </div>
    </article>
  );
}

function FeaturedProject({ project, n }: { project: Project; n: number }) {
  if (project.video) return <VideoProject project={project} video={project.video} n={n} />;
  return (
    <article className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
      <div className="flex min-w-0 max-w-measure flex-[1_1_420px] flex-col gap-2">
        <ProjectTitle project={project} n={n} />
        <ProjectDetails project={project} />
      </div>
      {/* The photo fills its frame, cropped a little above the middle. */}
      {project.image ? (
        <div className="relative aspect-[3/4] w-[210px] flex-none overflow-hidden rounded">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="210px"
            className="object-cover object-[50%_12%]"
          />
        </div>
      ) : null}
    </article>
  );
}

function SmallerProject({ project }: { project: Project }) {
  return (
    <p>
      <strong>{project.name}.</strong> {project.summary}
      {entryLinks(project).length > 0 ? (
        <>
          {' '}
          <ProjectLinks links={entryLinks(project)} project={project.name} inline />
        </>
      ) : null}
    </p>
  );
}

export default function Projects() {
  const shipped = projects.filter((p) => p.status === 'shipped' && isListed(p));
  const featured = shipped.filter((p) => p.tier === 'featured');
  const smaller = shipped.filter((p) => p.tier === 'smaller');

  return (
    <Section id="projects" title="Projects">
      <div className="flex flex-col gap-11">
        {featured.map((project, i) => (
          <FeaturedProject key={project.name} project={project} n={i + 1} />
        ))}
        <BuildingNow />
        {smaller.length > 0 ? (
          <Subsection id="smaller-projects" title="Smaller projects">
            {smaller.map((project) => (
              <SmallerProject key={project.name} project={project} />
            ))}
          </Subsection>
        ) : null}
        <News />
      </div>
    </Section>
  );
}
