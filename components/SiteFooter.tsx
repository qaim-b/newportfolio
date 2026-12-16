import { site } from '@/content/site';

export default function SiteFooter() {
  return (
    <footer className="border-t border-rule pb-12 pt-6 text-sm text-muted">
      <p>Last updated {site.lastUpdated}.</p>
    </footer>
  );
}
