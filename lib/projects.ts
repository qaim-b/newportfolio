import { projects } from '@/content/site';
import type { Link, Project, ProjectPage } from '@/content/types';

export type ProjectWithPage = Project & { page: ProjectPage };

/** A project gets its own page when it has a `page` and has been started. */
export function hasPage(project: Project): project is ProjectWithPage {
  return project.page !== undefined && project.status !== 'planned';
}

/** Projects that have their own page, in the order they are listed. */
export function projectsWithPages(): ProjectWithPage[] {
  return projects.filter(hasPage);
}

/** The entries readers see in lists: those that belong to a gathering page stay behind it. */
export function isListed(project: Project): boolean {
  return project.partOf === undefined;
}

/** For a project that belongs to a gathering page: that page, and everything on it in order. */
export function gathering(project: Project) {
  const page = project.partOf ? findProject(project.partOf) : undefined;
  return page ? { page, items: projectsWithPages().filter((p) => p.partOf === project.partOf) } : undefined;
}

export function findProject(slug: string): ProjectWithPage | undefined {
  return projectsWithPages().find((p) => p.page.slug === slug);
}

export function projectPath(project: ProjectWithPage): string {
  return `/projects/${project.page.slug}`;
}

/** The project's own links, with its page first when it has one. */
export function entryLinks(project: Project): Link[] {
  if (!hasPage(project)) return project.links;
  return [{ label: 'Project page', href: projectPath(project) }, ...project.links];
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
