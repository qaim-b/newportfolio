import type { Link } from '@/content/types';

/** Email, GitHub and LinkedIn marks on a 24 by 24 grid. The logos belong to their owners. */
const marks: Record<string, string> = {
  mail: 'M3.5 4h17A2.5 2.5 0 0 1 23 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-17A2.5 2.5 0 0 1 1 17.500v-11A2.5 2.5 0 0 1 3.500 4Zm.55 2L12 12.050 19.950 6H4.050ZM21 7.700l-8.400 6.400a1 1 0 0 1-1.200 0L3 7.700v9.800c0 .28.22.5.5.5h17a.5.5 0 0 0 .5-.5V7.700Z',
  github:
    'M12 .5C5.650.5.5 5.650.5 12c0 5.080 3.290 9.390 7.860 10.910.58.110.79-.25.79-.56v-1.960c-3.200.700-3.870-1.540-3.870-1.540-.52-1.330-1.280-1.690-1.280-1.690-1.040-.71.080-.70.080-.70 1.160.080 1.760 1.190 1.760 1.190 1.030 1.760 2.700 1.250 3.360.96.100-.75.400-1.250.73-1.540-2.550-.29-5.240-1.280-5.240-5.680 0-1.260.45-2.280 1.190-3.090-.12-.29-.52-1.460.110-3.040 0 0 .97-.31 3.160 1.180a11 11 0 0 1 5.760 0c2.190-1.490 3.150-1.180 3.150-1.180.63 1.580.23 2.750.110 3.040.74.81 1.190 1.830 1.190 3.090 0 4.410-2.690 5.380-5.250 5.670.41.36.78 1.060.78 2.140v3.170c0 .31.21.67.80.56A11.500 11.500 0 0 0 23.500 12C23.500 5.650 18.350.5 12 .5Z',
  linkedin:
    'M20.450 20.450h-3.560v-5.570c0-1.330-.030-3.040-1.850-3.040-1.850 0-2.140 1.450-2.140 2.940v5.670H9.350V9h3.410v1.560h.050c.480-.900 1.640-1.850 3.370-1.850 3.600 0 4.270 2.370 4.270 5.460v6.280ZM5.340 7.430a2.060 2.060 0 1 1 0-4.130 2.060 2.060 0 0 1 0 4.130ZM7.120 20.450H3.560V9h3.560v11.450ZM22.220 0H1.770C.79 0 0 .77 0 1.730v20.540C0 23.230.79 24 1.770 24h20.450c.98 0 1.780-.77 1.780-1.730V1.730C24 .77 23.200 0 22.220 0Z',
};

const markFor = (href: string) =>
  href.startsWith('mailto:') ? 'mail' : href.includes('github.com') ? 'github' : 'linkedin';

/** The contact links as buttons, each with its logo. Dark on hover, and pushed in a little when pressed. */
export default function ContactButtons({ links }: { links: Link[] }) {
  return (
    <ul role="list" className="flex flex-wrap gap-3">
      {links.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            className="flex min-h-[44px] items-center gap-2.5 rounded-lg border-[1.5px] border-navy bg-white px-4 text-[16px] font-semibold text-navy no-underline transition-colors duration-150 hover:bg-navy hover:text-white active:translate-y-px active:border-link active:bg-link active:text-white"
          >
            <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true">
              <path d={marks[markFor(link.href)]} />
            </svg>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
