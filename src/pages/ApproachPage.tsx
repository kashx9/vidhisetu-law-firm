import { PageHero } from "@/components/common/PageHero";
import { Section, SectionHeading } from "@/components/common/Section";
import { Reveal } from "@/components/common/Reveal";
import { ConsultationBand } from "@/components/sections/ConsultationBand";
import { usePageMeta } from "@/hooks/usePageMeta";
import { approachIntro, approachSteps, approachClosing } from "@/content/approach";
import { site } from "@/content/site";

export default function ApproachPage() {
  usePageMeta({
    title: `Our Approach — ${site.name}`,
    description: approachIntro.lead,
  });

  return (
    <>
      <PageHero
        eyebrow={approachIntro.eyebrow}
        title={approachIntro.headline}
        lead={approachIntro.lead}
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Approach" }]}
      />

      <Section>
        <ol className="space-y-px bg-border">
          {approachSteps.map((step, index) => (
            <Reveal
              as="li"
              key={step.number}
              delay={index * 40}
              className="grid gap-6 bg-background py-10 md:grid-cols-[6rem_1fr_2fr] md:items-baseline md:gap-10 md:py-12"
            >
              <span className="font-display text-5xl leading-none text-accent/35">
                {step.number}
              </span>
              <h2 className="font-display text-2xl italic text-primary">{step.title}</h2>
              <p className="text-[1.0625rem] leading-relaxed text-muted-foreground">
                {step.summary}
              </p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <Section tone="sand">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <SectionHeading eyebrow="The Vidhi Setu Way" headline={approachClosing.headline} />
          <div className="space-y-5">
            {approachClosing.body.map((paragraph) => (
              <p key={paragraph} className="text-[1.0625rem] leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
            <p className="border-l-2 border-accent pl-5 font-display text-xl text-primary">
              {approachClosing.tagline}
            </p>
          </div>
        </div>
      </Section>

      <ConsultationBand />
    </>
  );
}
