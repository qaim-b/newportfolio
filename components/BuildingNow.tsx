import { buildingNowIntro, projects } from '@/content/site';
import type { Project, ProjectStatus } from '@/content/types';
import { entryLinks } from '@/lib/projects';
import ProjectLinks from './ProjectLinks';
import Section from './Section';

const statusLabel: Record<ProjectStatus, string> = {
  shipped: 'Shipped',
  'in-progress': 'In progress',
  planned: 'Planned, not started',
};

/** One project: run-in name and summary, then the stack and status, then its links. */
function Entry({ project }: { project: Project }) {
  const links = entryLinks(project);
  return (
    <li className="flex flex-col gap-2">
      <p>
        <strong>{project.name}.</strong> {project.summary}
      </p>
      {/* Planned projects sit under "Next", which already says what they are; no status line. */}
      {project.status !== 'planned' || project.stack ? (
        <p className="text-[15px] text-muted">
          {project.stack ? `${project.stack}. ` : null}
          {project.status !== 'planned' ? <em>{statusLabel[project.status]}.</em> : null}
        </p>
      ) : null}
      {links.length > 0 ? <ProjectLinks links={links} project={project.name} /> : null}
    </li>
  );
}

/**
 * Work in progress, then the planned projects under "Next". A project moves
 * up to Projects when its status becomes `shipped`.
 */
export default function BuildingNow() {
  const current = projects.filter((p) => p.status === 'in-progress');
  const next = projects.filter((p) => p.status === 'planned');
  if (current.length === 0 && next.length === 0) return null;

  return (
    <Section id="building-now" title="Building now">
      <div className="flex max-w-measure flex-col gap-5">
        <p>{buildingNowIntro}</p>
        {current.length > 0 ? (
          <ul role="list" className="flex flex-col gap-5">
            {current.map((project) => (
              <Entry key={project.name} project={project} />
            ))}
          </ul>
        ) : null}
        {next.length > 0 ? (
          <div className="flex flex-col gap-3.5 pt-2">
            <h3 className="text-[17px] font-semibold leading-[1.4] text-navy">Next</h3>
            <ul role="list" className="flex flex-col gap-5">
              {next.map((project) => (
                <Entry key={project.name} project={project} />
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </Section>
  );
}
