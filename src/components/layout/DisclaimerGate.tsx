import * as React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getLenis } from "@/providers/SmoothScroll";
import { disclaimer } from "@/content/disclaimer";
import { getLegalDocument } from "@/content/legal";
import { Markdown } from "@/components/common/Markdown";
import { ScrollTrigger } from "@/lib/motion";
import { announceDisclaimerClosed, isDisclaimerAccepted } from "@/lib/disclaimer";

/**
 * First-visit Bar Council disclaimer. It cannot be dismissed except by ticking
 * acceptance and proceeding. The Privacy Policy and Terms links open inside the
 * popup itself (with a way back), so reading them never exposes the site.
 */
export function DisclaimerGate() {
  const [open, setOpen] = React.useState(() => !isDisclaimerAccepted());
  const [checked, setChecked] = React.useState(false);
  const [docSlug, setDocSlug] = React.useState<string | null>(null);
  const doc = docSlug ? getLegalDocument(docSlug) : undefined;
  const body = React.useRef<HTMLDivElement>(null);
  const visible = open;

  // Each view starts at the top of the scroll area.
  React.useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [docSlug]);

  React.useEffect(() => {
    if (!visible) return;
    const lenis = getLenis();
    lenis?.stop();
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
      lenis?.start();
    };
  }, [visible]);

  // Runs on the real open → closed change only. (Effect cleanups also run on
  // remounts, e.g. React's dev double-mount, so they can't carry this.)
  const wasOpen = React.useRef(visible);
  React.useEffect(() => {
    if (visible) {
      wasOpen.current = true;
      return;
    }
    if (!wasOpen.current) return;
    wasOpen.current = false;
    // The scroll lock hid the scrollbar, so pinned sections measured the page
    // ~15px too wide and the page scrolled sideways. Re-measure now the
    // scrollbar is back, then tell the page (the hero entrance) it can start.
    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      announceDisclaimerClosed();
    });
    return () => cancelAnimationFrame(frame);
  }, [visible]);

  if (!visible) return null;

  const proceed = () => {
    try {
      localStorage.setItem(disclaimer.storageKey, "1");
    } catch {
      /* private mode: accept for this visit only */
    }
    setOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-primary/70 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="disclaimer-title"
        className="flex max-h-[90svh] w-full max-w-2xl flex-col border border-border bg-background shadow-2xl"
      >
        <div className="border-b border-border px-6 py-5 md:px-10">
          {doc ? (
            <button
              type="button"
              onClick={() => setDocSlug(null)}
              className="mb-3 inline-flex items-center gap-1.5 text-xs uppercase tracking-eyebrow text-accent hover:text-primary"
            >
              <ArrowLeft aria-hidden className="h-3.5 w-3.5" />
              Back to disclaimer
            </button>
          ) : null}
          <h2 id="disclaimer-title" className="font-display text-2xl uppercase tracking-[0.12em] text-primary">
            {doc ? doc.title : disclaimer.title}
          </h2>
        </div>

        <div ref={body} data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-6 md:px-10">
          {doc ? (
            <Markdown className="text-sm [&>*:first-child]:mt-0">{doc.body}</Markdown>
          ) : (
            <div className="space-y-4">
              {disclaimer.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-sm leading-relaxed text-primary/80">
                  {paragraph}
                </p>
              ))}
              <p className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm">
                {disclaimer.links.map((link) => (
                  <button
                    key={link.slug}
                    type="button"
                    onClick={() => setDocSlug(link.slug)}
                    className="text-accent underline underline-offset-4 hover:text-primary"
                  >
                    {link.label}
                  </button>
                ))}
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 border-t border-border px-6 py-5 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <label className="flex cursor-pointer items-center gap-3 text-xs font-medium uppercase tracking-eyebrow text-primary">
            <input
              type="checkbox"
              checked={checked}
              onChange={(event) => setChecked(event.target.checked)}
              className="h-4 w-4 accent-[hsl(var(--primary))]"
            />
            {disclaimer.acceptLabel}
          </label>
          <Button size="lg" disabled={!checked} onClick={proceed} autoFocus={false}>
            {disclaimer.proceedLabel}
            <ArrowRight aria-hidden />
          </Button>
        </div>
      </div>
    </div>
  );
}
