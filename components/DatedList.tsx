import type { ReactNode } from 'react';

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
