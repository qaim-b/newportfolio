import { Fragment } from 'react';
import type { Link } from '@/content/types';

/**
 * A project's links. Each carries the project name for screen readers,
 * so a list of links doesn't read as "Code, Code, Code".
 */
export default function ProjectLinks({
  links,
  project,
  inline = false,
}: {
  links: Link[];
  project: string;
  inline?: boolean;
}) {
  const items = links.map((link) => (
    <a key={link.href} href={link.href}>
      {link.label}
      <span className="sr-only">: {project}</span>
    </a>
  ));

  if (inline) {
    return (
      <>
        {items.map((item, i) => (
          <Fragment key={links[i].href}>
            {i > 0 ? ', ' : null}
            {item}
          </Fragment>
        ))}
      </>
    );
  }

  return <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[15px] font-medium">{items}</div>;
}
