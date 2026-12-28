import type { ReactNode } from "react";

export default function SectionHeading({ number, title, children }: {
  number: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#e4e4e0] pb-5 sm:mb-11">
      <h2 className="flex items-baseline gap-3 text-[clamp(1.55rem,4vw,2.75rem)] font-medium leading-tight tracking-[-0.045em] sm:gap-5">
        <span aria-hidden="true" className="shrink-0 font-mono text-xs tracking-normal text-[#174c43] sm:text-sm">{number} /</span>
        {title}
      </h2>
      {children}
    </div>
  );
}
