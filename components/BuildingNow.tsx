import { projects } from '@/content/site';
import type { Project } from '@/content/types';
import { entryLinks } from '@/lib/projects';
import ProjectLinks from './ProjectLinks';
import Section from './Section';

/** One project: run-in name and summary, then its links. The headings already say how far along it is. */
function Entry({ project }: { project: Project }) {
  const links = entryLinks(project);
  return (
    <li className="flex flex-col gap-2">
      <p>
        <strong>{project.name}.</strong> {project.summary}
      </p>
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
            <ul role="list" className="flex flex-col gap-2">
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
