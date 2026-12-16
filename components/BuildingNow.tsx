import { buildingNowIntro, projects } from '@/content/site';
import type { ProjectStatus } from '@/content/types';
import Section from './Section';

const statusLabel: Record<ProjectStatus, string> = {
  'in-progress': 'In progress',
  shipped: 'Shipped',
};

/** Projects that aren't finished. Each moves up to Projects when its status becomes `shipped`. */
export default function BuildingNow() {
  const current = projects.filter((p) => p.status === 'in-progress');
  if (current.length === 0) return null;

  return (
    <Section id="building-now" title="Building now">
      <div className="flex max-w-measure flex-col gap-5">
        <p>{buildingNowIntro}</p>
        <ul role="list" className="flex flex-col gap-5">
          {current.map((project) => (
            <li key={project.name} className="flex flex-col gap-1">
              <p>
                <strong>{project.name}.</strong> {project.summary}
              </p>
              <p className="text-[15px] text-muted">
                {project.stack ? `${project.stack}. ` : null}
                <em>{statusLabel[project.status]}.</em>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
