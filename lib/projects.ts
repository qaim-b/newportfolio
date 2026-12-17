import { projects } from '@/content/site';
import type { Project, ProjectPage } from '@/content/types';

export type ProjectWithPage = Project & { page: ProjectPage };

/** Shipped projects that have their own page, in the order they are listed. */
export function projectsWithPages(): ProjectWithPage[] {
  return projects.filter(
    (p): p is ProjectWithPage => p.status === 'shipped' && p.page !== undefined,
  );
}

export function findProject(slug: string): ProjectWithPage | undefined {
  return projectsWithPages().find((p) => p.page.slug === slug);
}

export function projectPath(project: ProjectWithPage): string {
  return `/projects/${project.page.slug}`;
}

function withoutFinalStop(text: string) {
  return text.replace(/\.\s*$/, '');
}

/** "Solo project. Users: …. Result: …." from whichever of those facts are filled in. */
export function factLine(project: Project): string {
  const labelled: [string, string | undefined][] = [
    ['Users', project.users],
    ['Result', project.result],
    ['Paper', project.paper],
  ];
  const parts = labelled
    .filter((fact): fact is [string, string] => Boolean(fact[1]))
    .map(([label, text]) => `${label}: ${withoutFinalStop(text)}.`);
  if (project.role) parts.unshift(`${withoutFinalStop(project.role)}.`);
  return parts.join(' ');
}
