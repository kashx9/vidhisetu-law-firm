import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/Section";
import { hero } from "@/content/homepage";
import { site } from "@/content/site";
import { Magnetic } from "@/components/motion/Magnetic";
import {
  dur,
  ease,
  enterFrom,
  eyebrowIn,
  gsap,
  revealHeading,
  stagger,
  useMotion,
  wordRise,
} from "@/lib/motion";

/**
 * The source illustration is black ink on mustard. `grayscale + contrast`
 * pushes the mustard to white and keeps the ink, then `multiply` drops the
 * white onto the ivory paper — so the yellow disappears and only a faint ink
 * drawing is left. Multiply needs an opaque backdrop inside its own stacking
 * context, which is why the drift layer carries `bg-background`.
 */
const ART_SRC = "/hero-scales.jpg";
/** Keeps the head in frame when the artwork is cropped to the hero. */
const ART_POSITION = "50% 72%";

export function Hero() {
  const ref = useMotion<HTMLElement>((scope) => {
    // The load sequence: the drawing surfaces first, the words follow.
    const cleanup = revealHeading(scope.querySelector("h1"), (words) =>
      gsap
        .timeline()
        .fromTo(
          "[data-hero='art']",
          { opacity: 0, scale: 1.04 },
          { opacity: 1, scale: 1, duration: dur.slow * 1.6, ease: ease.out },
          0,
        )
        .add(eyebrowIn(scope), 0.15)
        .from(words, wordRise, 0.35)
        .from("[data-motion='lead']", { ...enterFrom }, "-=0.3")
        .from("[data-motion='actions'] > *", { ...enterFrom, stagger: stagger.items }, "-=0.45")
        .from("[data-motion='tagline']", { ...enterFrom }, "-=0.4")
        .from("[data-motion='markers'] > *", { ...enterFrom, stagger: stagger.items }, "-=0.4"),
    );

    // On scroll the drawing simply fades away as the hero leaves the screen.
    gsap.to("[data-hero='drift']", {
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: scope, start: "top top", end: "70% top", scrub: 0.6 },
    });

    return cleanup;
  });

  return (
    <section ref={ref} className="relative isolate overflow-hidden border-b border-border bg-background">
      {/* Background artwork — decorative. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div data-hero="art" className="absolute inset-0">
          <div data-hero="drift" className="absolute inset-0 isolate bg-background">
            <img
              src={ART_SRC}
              alt=""
              width={736}
              height={485}
              loading="eager"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover opacity-[0.09] mix-blend-multiply"
              style={{ filter: "grayscale(1) contrast(2.6)", objectPosition: ART_POSITION }}
            />
          </div>
        </div>
        {/* Softens the drawing where the headline sits so the type stays crisp. */}
        <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_42%,hsl(var(--background)/0.7),transparent_75%)]" />
      </div>

      <Container
        data-hero="content"
        className="flex min-h-[calc(100svh-5rem)] flex-col items-center justify-center py-20 text-center md:py-24"
      >
        <h1 className="mx-auto font-display text-[2.75rem] leading-[1.04] tracking-[-0.01em] text-primary sm:text-[3.375rem] md:text-[4rem] lg:text-[5.25rem] xl:text-[5.75rem]">
          {/* Phones: one word per line. From sm up: two lines, the break before "&". */}
          <span className="block sm:inline">{hero.headline.first}</span>{" "}
          <em className="block italic sm:inline">{hero.headline.second}</em>
          <br aria-hidden className="hidden sm:block" />
          <span className="block sm:inline">
            <span className="pr-[0.08em] text-[1.05em] italic text-accent">&amp;</span>{" "}
            {hero.headline.last}
          </span>
        </h1>

        <div data-motion="lead" className="mx-auto mt-7">
          <p className="max-w-2xl text-balance text-lg leading-relaxed text-primary/75">
            {hero.supporting}
          </p>
        </div>

        <div
          data-motion="actions"
          className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Magnetic>
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link to={site.cta.primary.href}>
                {site.cta.primary.label}
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </Magnetic>
          <Button asChild size="lg" variant="outline" className="bg-background/80">
            <Link to={site.cta.secondary.href}>{site.cta.secondary.label}</Link>
          </Button>
        </div>

        <p data-motion="tagline" className="mt-8 text-balance font-display text-lg italic text-primary/80">
          {hero.tagline}
        </p>

        <dl
          data-motion="markers"
          className="mx-auto mt-12 grid w-full max-w-lg grid-cols-3 gap-6 border-t border-border pt-8"
        >
          {hero.markers.map((marker) => (
            <div key={marker.label}>
              <dt className="sr-only">{marker.label}</dt>
              <dd>
                <span className="block font-display text-3xl text-primary">{marker.value}</span>
                <span className="mt-2 block text-xs leading-snug text-primary/70">
                  {marker.label}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
