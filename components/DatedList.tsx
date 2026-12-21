import type { ReactNode } from 'react';
import type { LogoName } from '@/content/types';

export interface DatedRow {
  key: string;
  label: ReactNode;
  content: ReactNode;
}

const labelColumn = {
  narrow: 'sm:grid-cols-[110px_minmax(0,1fr)]',
  wide: 'sm:grid-cols-[140px_minmax(0,1fr)]',
} as const;

const rowGap = {
  tight: 'gap-4 sm:gap-2.5',
  loose: 'gap-6 sm:gap-7',
} as const;

/**
 * Two columns from the small breakpoint up: a muted label (usually a date)
 * on the left, the entry on the right. On phones the label sits above.
 */
export default function DatedList({
  rows,
  column = 'wide',
  spacing = 'loose',
}: {
  rows: DatedRow[];
  column?: keyof typeof labelColumn;
  spacing?: keyof typeof rowGap;
}) {
  return (
    <ul role="list" className={`flex max-w-[900px] flex-col ${rowGap[spacing]}`}>
      {rows.map((row) => (
        <li key={row.key} className={`grid grid-cols-1 gap-x-6 ${labelColumn[column]}`}>
          <div className="text-[15px] text-muted tabular-nums sm:text-[17px]">{row.label}</div>
          <div className="min-w-0">{row.content}</div>
        </li>
      ))}
    </ul>
  );
}

/** The heading-and-paragraph body used by Experience and Education rows. */
export function Entry({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <h3 className="text-[17px] font-semibold leading-[1.5] text-navy">{title}</h3>
      {children ? <p>{children}</p> : null}
    </div>
  );
}

/**
 * An Experience or Education row: the logo in a white box on the left, then the
 * title with its dates at the right edge. On phones the logo sits above. The
 * title already names the place, so the logo has no alt text.
 */
export function LogoRow({
  logo,
  title,
  period,
  children,
}: {
  logo?: LogoName;
  title: ReactNode;
  period: string;
  children?: ReactNode;
}) {
  return (
    <li className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-[140px_minmax(0,1fr)]">
      <div>
        {logo ? (
          <div className="flex h-[60px] w-[128px] items-center justify-center rounded border border-rule bg-white sm:h-[68px] sm:w-[140px]">
            {/* eslint-disable-next-line @next/next/no-img-element -- small, already sized */}
            <img
              src={`/logos/${logo}.webp`}
              alt=""
              loading="lazy"
              className="max-h-[44px] max-w-[104px] object-contain sm:max-h-[50px] sm:max-w-[114px]"
            />
          </div>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-col gap-1.5">
        <div className="flex flex-col gap-x-6 sm:flex-row sm:justify-between">
          <h3 className="text-[17px] font-semibold leading-[1.5] text-navy">{title}</h3>
          <p className="shrink-0 text-[15px] leading-[1.7] text-muted tabular-nums">{period}</p>
        </div>
        {children}
      </div>
    </li>
  );
}
