import { Fragment } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/common/Section";
import { hero } from "@/content/homepage";
import { site } from "@/content/site";
import { Magnetic } from "@/components/motion/Magnetic";
import { dur, ease, gsap, useMotion } from "@/lib/motion";
import { isDisclaimerAccepted, onDisclaimerClosed } from "@/lib/disclaimer";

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

/**
 * Headline line-height. The dash is positioned in `em` from this, so it lines
 * up with each word at every font size without measuring the DOM.
 */
const LINE = 1.04;
/** Where the dash sits within a line: just above the middle of the capitals. */
const DASH_Y = 0.6;

/** The entrance plays once per page load, not on every return to the homepage. */
let introPlayed = false;

/**
 * Homepage hero: three stacked words, left aligned, over the faint scales
 * drawing. On load the words surface in grey, then a gold dash — the same mark
 * that flags the active practice in "What We Do" — steps down them, turning
 * each navy, and rests beside "Growth".
 *
 * The finished state is the CSS default (all navy, dash on "Growth"), so a
 * visitor with reduced motion — or without the script — sees it immediately.
 * Only the headline animates; everything else is readable and clickable at once.
 */
export function Hero() {
  const ref = useMotion<HTMLElement>((scope) => {
    const title = scope.querySelector<HTMLElement>("[data-hero='title']");
    const h1 = scope.querySelector<HTMLElement>("h1");
    const dash = scope.querySelector<HTMLElement>("[data-hero='dash']");
    const words = gsap.utils.toArray<HTMLElement>("[data-hero='word']", scope);
    if (!title || !h1 || !dash || words.length !== 3) return;

    // Exit: tied to scroll, so scrolling back up reverses it.
    gsap.to(title, {
      opacity: 0,
      y: -30,
      ease: "none",
      scrollTrigger: { trigger: scope, start: "top top", end: "60% top", scrub: 0.5 },
    });
    gsap.to("[data-hero='drift']", {
      opacity: 0,
      ease: "none",
      scrollTrigger: { trigger: scope, start: "top top", end: "80% top", scrub: 0.6 },
    });

    if (introPlayed) return;

    // The drawing surfaces on load, as before; it never waits for the dialog.
    gsap.fromTo(
      "[data-hero='art']",
      { opacity: 0, scale: 1.04 },
      { opacity: 1, scale: 1, duration: dur.slow * 1.6, ease: ease.out },
    );

    const navy = getComputedStyle(h1).color;
    const grey = navy.replace(/^rgb\((.+)\)$/, "rgba($1, 0.22)");

    gsap.set(h1, { "--hero-step": 0 });
    gsap.set(words, { opacity: 0, color: grey });
    gsap.set(dash, { opacity: 0, scaleX: 0 });

    const move = { duration: 0.5, ease: "power2.inOut" };
    const ink = { color: navy, duration: 0.35, ease: "power1.inOut" };
    const pause = "+=0.25";

    const intro = gsap
      .timeline({ paused: true, onComplete: () => void (introPlayed = true) })
      // 1. All three words, quickly, in light grey.
      .to(words, { opacity: 1, duration: 0.4, stagger: 0.06, ease: "power1.out" })
      // 2. The dash draws in beside "Consulting", which turns navy.
      .to(dash, { opacity: 1, scaleX: 1, duration: 0.4, ease: ease.out }, "+=0.05")
      .to(words[0], ink, "<")
      // 3. Down to "Compliance".
      .to(h1, { "--hero-step": 1, ...move }, pause)
      .to(words[1], ink, "-=0.2")
      // 4. Down to "Growth", where it stays.
      .to(h1, { "--hero-step": 2, ...move }, pause)
      .to(words[2], ink, "-=0.2");

    // First visit: the disclaimer covers the page, so wait for it to close.
    if (isDisclaimerAccepted()) {
      intro.play();
      return;
    }
    return onDisclaimerClosed(() => intro.play());
  });

  return (
    <section ref={ref} className="relative isolate overflow-hidden border-b border-border bg-background">
      {/* Background artwork — decorative. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 select-none">
        <div data-hero="art" className="absolute inset-0">
          <div data-hero="drift" className="absolute inset-0 isolate bg-background">
            <img
              src={ART_SRC}
              alt=""
              width={736}
              height={485}
              loading="eager"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover opacity-[0.09] mix-blend-multiply"
              style={{ filter: "grayscale(1) contrast(2.6)", objectPosition: ART_POSITION }}
            />
          </div>
        </div>
        {/* Softens the drawing in the middle of the hero so the type stays crisp. */}
        <div className="absolute inset-0 bg-[radial-gradient(60%_45%_at_50%_42%,hsl(var(--background)/0.7),transparent_75%)]" />
      </div>

      <Container className="relative z-10 flex flex-col justify-center pb-10 pt-14 md:pb-14 md:pt-20 lg:min-h-[calc(100svh-5rem)] lg:py-12">
        {/* One left edge for everything; the dash hangs in the gutter to its left. */}
        <div className="pl-9 lg:w-[55%] lg:pl-20">
          <div data-hero="title">
            <h1
              className="relative font-display font-normal text-primary text-[clamp(2.75rem,13vw,4.5rem)] lg:text-[clamp(4rem,7vw,6.5rem)]"
              style={{ lineHeight: LINE }}
            >
              {/* The track moves between lines; the dash inside it draws in. */}
              <span
                aria-hidden
                className="pointer-events-none absolute -left-9 top-0 block w-6 lg:-left-20 lg:w-14"
                style={{ transform: `translateY(calc(var(--hero-step, 2) * ${LINE}em + ${DASH_Y}em))` }}
              >
                <span data-hero="dash" className="-mt-[0.75px] block h-[1.5px] origin-left bg-accent" />
              </span>

              {hero.headline.map((word, index) => (
                <Fragment key={word}>
                  {/* Read as "Consulting, Compliance, Growth" without showing the commas. */}
                  {index > 0 ? <span className="sr-only">, </span> : null}
                  <span data-hero="word" className="block">
                    {word}
                  </span>
                </Fragment>
              ))}
            </h1>
          </div>

          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-primary/75">{hero.supporting}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Magnetic className="w-full sm:w-auto">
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

          <p className="mt-7 font-display text-lg italic text-primary/80">{hero.tagline}</p>

          <dl className="mt-8 grid max-w-[32rem] grid-cols-3 gap-6 border-t border-border pt-7 lg:flex lg:gap-12">
            {hero.markers.map((marker) => (
              <div key={marker.label}>
                <dt className="sr-only">{marker.label}</dt>
                <dd>
                  <span className="block font-display text-3xl text-primary">{marker.value}</span>
                  <span className="mt-2 block text-xs leading-snug text-primary/70">{marker.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>

    </section>
  );
}
