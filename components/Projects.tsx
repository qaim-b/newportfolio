import Image from 'next/image';
import { projects } from '@/content/site';
import type { Link, Project, ProjectVideo as Video } from '@/content/types';
import { factLine, projectPath, type ProjectWithPage } from '@/lib/projects';
import ProjectLinks from './ProjectLinks';
import ProjectVideo from './ProjectVideo';
import Section from './Section';

function hasPage(project: Project): project is ProjectWithPage {
  return project.page !== undefined;
}

/** The project's own links, with its page first when it has one. */
function entryLinks(project: Project): Link[] {
  if (!hasPage(project)) return project.links;
  return [{ label: 'Project page', href: projectPath(project) }, ...project.links];
}

/** The title links to the project's page when there is one. */
function ProjectTitle({ project }: { project: Project }) {
  const title = project.title ?? project.name;
  return (
    <h3 className="text-xl font-semibold leading-[1.35] text-navy">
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
