import { ArrowUpRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { currentProjects, pastProjects } from "@/lib/projects";
import type { Testimonial } from "@/lib/testimonials";
import { cn } from "@/lib/utils";

type TestimonialsSectionProps = {
  testimonials: Testimonial[];
  /** Example quotes in development: shows a banner saying so. */
  preview?: boolean;
};

/** Public URL of the project a quote is about, so visitors can check it. */
function projectUrl(name: string) {
  return (
    [...currentProjects, ...pastProjects].find((p) => p.name === name)?.url ??
    null
  );
}

export default function TestimonialsSection({
  testimonials,
  preview = false,
}: TestimonialsSectionProps) {
  const t = useTranslations("home.testimonials");
  const tProject = useTranslations("common.project");
  const locale = useLocale() as Locale;

  return (
    <section className="container mx-auto border-b border-gray-200 py-16 md:py-40">
      {preview && (
        <p className="mb-8 rounded-lg border border-dashed border-amber-400 bg-amber-50 px-4 py-3 font-mono text-xs text-amber-900">
          Development preview: example quotes, not shown in production. Add
          real quotes to lib/testimonials.ts.
        </p>
      )}
      <div data-reveal className="mb-10 grid gap-6 md:mb-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-600">
            {t("label")}
          </p>
        </div>
        <div className="lg:col-span-8">
          <h2 className="font-inter-tight text-4xl font-light leading-none tracking-tight text-balance md:text-7xl">
            {t.rich("title", {
              em: (chunks) => (
                <em className="italic text-violet-600">{chunks}</em>
              ),
            })}
          </h2>
        </div>
      </div>

      <div
        data-reveal
        className={cn(
          "grid border-y border-gray-200",
          testimonials.length > 1 && "md:grid-cols-2 md:gap-px md:bg-gray-200",
        )}
      >
        {testimonials.map((item) => {
          const url = projectUrl(item.project);
          return (
            <figure
              key={`${item.project}-${item.name}`}
              className="flex flex-col border-b border-gray-200 bg-white py-10 last:border-b-0 md:border-b-0 md:py-14 md:odd:pr-12 md:even:pl-12"
            >
              <span
                aria-hidden="true"
                className="-mb-2 block h-10 font-serif text-7xl leading-none text-violet-600 md:h-12 md:text-8xl"
              >
                “
              </span>
              <blockquote className="font-inter-tight text-2xl font-light leading-snug tracking-tight text-pretty md:text-[30px] md:leading-[1.3]">
                <p>{item.quote[locale]}</p>
              </blockquote>

              <figcaption className="mt-10 flex items-center gap-4 md:mt-auto md:pt-12">
                <span
                  aria-hidden="true"
                  className="flex size-11 shrink-0 items-center justify-center rounded-full bg-violet-50 font-inter-tight text-lg text-violet-700"
                >
                  {item.name.charAt(0)}
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-neutral-950">
                    {item.name}
                  </span>
                  <span className="mt-0.5 flex flex-wrap items-center gap-x-1.5 font-mono text-[11px] uppercase tracking-widest text-gray-500">
                    {item.role[locale]}
                    <span aria-hidden="true">·</span>
                    {url ? (
                      <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group -my-4 inline-flex items-center gap-0.5 py-4 text-gray-600 underline-offset-4 transition-colors hover:text-violet-600 hover:underline"
                      >
                        {item.project}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="size-3 transition-transform group-hover:-translate-y-px group-hover:translate-x-px"
                        />
                        <span className="sr-only">
                          {tProject("opensInNewTab")}
                        </span>
                      </a>
                    ) : (
                      item.project
                    )}
                  </span>
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
