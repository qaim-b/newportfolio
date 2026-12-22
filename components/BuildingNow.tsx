import { projects } from '@/content/site';
import type { Project } from '@/content/types';
import { entryLinks } from '@/lib/projects';
import ProjectLinks from './ProjectLinks';
import Subsection from './Subsection';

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
 * Part of Projects: work in progress, then the planned projects under "Next".
 * A project moves up to the numbered list when its status becomes `shipped`.
 */
export default function BuildingNow() {
  const current = projects.filter((p) => p.status === 'in-progress');
  const next = projects.filter((p) => p.status === 'planned');
  if (current.length === 0 && next.length === 0) return null;

  return (
    <Subsection id="building-now" title="Building now">
      {current.length > 0 ? (
        <ul role="list" className="flex flex-col gap-5">
          {current.map((project) => (
            <Entry key={project.name} project={project} />
          ))}
        </ul>
      ) : null}
      {next.length > 0 ? (
        <div className="flex flex-col gap-3.5 pt-2">
          <h4 className="text-[17px] font-semibold leading-[1.4] text-navy">Next</h4>
          <ul role="list" className="flex flex-col gap-2">
            {next.map((project) => (
              <Entry key={project.name} project={project} />
            ))}
          </ul>
        </div>
      ) : null}
    </Subsection>
  );
}
