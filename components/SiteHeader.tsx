import { site } from '@/content/site';

export default function SiteHeader() {
  return (
    <header>
      <a
        href="#main"
        className="sr-only bg-white px-3 py-2 focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10"
      >
        Skip to content
      </a>
      <nav aria-label="Main">
        <ul role="list" className="flex flex-wrap justify-end gap-x-7 gap-y-2 py-6 text-[15px] font-medium">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-navy no-underline hover:underline">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
