import type { DataTable } from '@/content/types';

/** Columns whose cells are all this short never wrap on wider screens. */
const SHORT_CELL = 20;

/**
 * A small table of numbers with thin rules between rows. The first cell of
 * each row heads it. On phones each row stacks, and every cell carries its
 * column's name, so no column is hidden off the side of the screen.
 */
export default function ProjectTable({ table }: { table: DataTable }) {
  // Keeps values like "Within 1e-6 N·m" on one line instead of breaking at the hyphen.
  const shortColumn = table.head.map((_, i) => table.rows.every((row) => (row[i] ?? '').length <= SHORT_CELL));
  return (
    <table role="table" className="flex w-full max-w-[900px] flex-col border-collapse text-left text-[15px] leading-[1.5] sm:table">
      {table.caption ? (
        <caption className="order-last block pt-2.5 text-left text-sm leading-normal text-muted sm:table-caption sm:caption-bottom">
          {table.caption}
        </caption>
      ) : null}
      <thead role="rowgroup" className="sr-only sm:not-sr-only sm:table-header-group">
        <tr role="row" className="border-b border-ink/40">
          {table.head.map((cell, i) =>
            cell ? (
              <th
                key={i}
                role="columnheader"
                scope="col"
                className="pb-2 pr-5 align-bottom font-semibold text-navy last:pr-0"
              >
                {cell}
              </th>
            ) : (
              <td key={i} role="cell" />
            ),
          )}
        </tr>
      </thead>
      <tbody role="rowgroup" className="block sm:table-row-group">
        {table.rows.map((row) => (
          <tr
            key={row[0]}
            role="row"
            className="flex flex-col gap-0.5 border-b border-rule py-2.5 sm:table-row sm:py-0"
          >
            {row.map((cell, i) =>
              i === 0 ? (
                <th
                  key={i}
                  role="rowheader"
                  scope="row"
                  className="font-medium text-navy sm:py-2 sm:pr-5 sm:align-top"
                >
                  {cell}
                </th>
              ) : (
                <td
                  key={i}
                  role="cell"
                  className={`tabular-nums sm:py-2 sm:pr-5 sm:align-top sm:last:pr-0${shortColumn[i] ? ' sm:whitespace-nowrap' : ''}`}
                >
                  {table.head[i] ? <span className="text-muted sm:hidden">{table.head[i]}: </span> : null}
                  {cell}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
