import type { ReactNode } from 'react';

/** A part of a section, such as Building now under Projects: a hairline above, a heading, then its content. */
export default function Subsection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className="flex max-w-measure scroll-mt-24 flex-col gap-4 border-t border-rule pt-8">
      <h3 id={headingId} className="font-display text-[22px] font-bold leading-[1.35] text-navy">
        {title}
      </h3>
      {children}
    </section>
  );
}
