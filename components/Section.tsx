import type { ReactNode } from 'react';

/** A page section: a hairline above, a heading, then its content. */
export default function Section({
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
    <section id={id} aria-labelledby={headingId} className="scroll-mt-24 border-t border-rule pb-12 pt-10">
      <h2
        id={headingId}
        className="mb-6 font-display text-[28px] font-bold leading-[1.3] tracking-[-0.01em] text-navy"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
