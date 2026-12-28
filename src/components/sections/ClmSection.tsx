import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Section, SectionHeading } from "@/components/common/Section";
import { sections } from "@/content/homepage";
import { enterFrom, gsap, onEnter, stagger, useMotion } from "@/lib/motion";

/**
 * CLM tool — a pitch on the left and, on the right, a drawn contract-review
 * panel: a document with one clause highlighted, and the three things the tool
 * does listed beneath it. The panel is illustration, not a screenshot, so it
 * never goes stale when the product's UI changes.
 */
export function ClmSection() {
  const { clm } = sections;

  const ref = useMotion<HTMLElement>(() => {
    gsap.from("[data-clm='panel']", { ...enterFrom, scrollTrigger: onEnter("[data-clm='panel']") });
    gsap.from("[data-clm='feature']", {
      ...enterFrom,
      stagger: stagger.items,
      scrollTrigger: onEnter("[data-clm='features']"),
    });
  });

  return (
    <Section ref={ref}>
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-20">
        <div>
          <SectionHeading eyebrow={clm.eyebrow} headline={clm.headline} supporting={clm.supporting} />
          <Button asChild size="lg" className="mt-9">
            <a href={clm.href} target="_blank" rel="noopener noreferrer">
              {clm.cta}
              <ArrowUpRight aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </Button>
        </div>

        <div data-clm="panel" className="min-w-0 border border-border bg-card">
          {/* The drawn document. Decorative: the feature list below says it in words. */}
          <div aria-hidden className="border-b border-border p-7 md:p-9">
            <div className="flex items-center justify-between gap-4">
              <span className="min-w-0 truncate text-[0.6875rem] uppercase tracking-eyebrow text-muted-foreground">
                Master Services Agreement
              </span>
              <span className="shrink-0 whitespace-nowrap text-[0.6875rem] uppercase tracking-eyebrow text-accent">
                Under review
              </span>
            </div>
            <div className="mt-6 space-y-2.5">
              <div className="h-2 w-11/12 bg-muted" />
              <div className="h-2 w-full bg-muted" />
              <div className="h-2 w-4/5 bg-muted" />
            </div>
            <div className="mt-5 border-l-2 border-accent bg-secondary/60 px-4 py-3">
              <div className="flex items-center justify-between gap-4">
                <span className="font-display text-base text-primary">Limitation of Liability</span>
                <span className="shrink-0 whitespace-nowrap border border-destructive/40 px-2 py-0.5 text-[0.625rem] uppercase tracking-[0.14em] text-destructive">
                  High risk
                </span>
              </div>
              <p className="mt-1.5 text-xs text-muted-foreground">Deviates from playbook position</p>
            </div>
            <div className="mt-5 space-y-2.5">
              <div className="h-2 w-full bg-muted" />
              <div className="h-2 w-3/4 bg-muted" />
            </div>
          </div>

          <ol data-clm="features" className="divide-y divide-border">
            {clm.features.map((feature, index) => (
              <li key={feature.title} data-clm="feature" className="flex gap-5 px-7 py-5 md:px-9">
                <span className="font-display text-sm text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg text-primary">{feature.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{feature.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
