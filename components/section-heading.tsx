import type { ReactNode } from "react";

type SectionHeadingProps = {
  /** Small mono label above the title, e.g. "(01) Expertise". */
  label: string;
  /** The h2 content; pass `t.rich(...)` for violet `<em>` highlights. */
  title: ReactNode;
  /** Optional short paragraph, shown beside the title on large screens. */
  intro?: ReactNode;
};

/**
 * Section header used on every page: label stacked on the title, both
 * aligned with the section's content. On large screens the intro sits on
 * the right, aligned with the title's last line.
 */
export default function SectionHeading({
  label,
  title,
  intro,
}: SectionHeadingProps) {
  return (
    <div
      data-reveal
      className="mb-10 md:mb-16 lg:grid lg:grid-cols-12 lg:items-end lg:gap-12"
    >
      <div className={intro ? "lg:col-span-7" : "lg:col-span-9"}>
        <p className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-violet-600">
          {label}
        </p>
        <h2 className="font-inter-tight text-4xl font-light leading-[1.05] tracking-tight text-balance md:text-5xl">
          {title}
        </h2>
      </div>
      {intro && (
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500 text-pretty lg:col-span-5 lg:mt-0">
          {intro}
        </p>
      )}
    </div>
  );
}
