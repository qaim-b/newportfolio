import { Fragment } from 'react';
import { profile, site } from '@/content/site';

/** Name and contact on every page, so a project page shared on its own still says whose it is. */
export default function SiteFooter() {
  return (
    <footer className="flex flex-col gap-1 border-t border-rule pb-12 pt-6 text-sm text-muted">
      <p>
        {profile.name}.{' '}
        {profile.contact.map((link, i) => (
          <Fragment key={link.href}>
            {i > 0 ? ', ' : null}
            <a href={link.href}>{link.label}</a>
          </Fragment>
        ))}
        .
      </p>
      <p>Last updated {site.lastUpdated}.</p>
    </footer>
  );
}
