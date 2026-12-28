import * as React from "react";
import { useLocation } from "react-router-dom";
import { ExternalLink, Scale } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Floating launcher for the Vidhi Setu AI (CLM) platform, fixed bottom-right
 * on every page. On phones it collapses to the icon and name and sits above
 * the sticky consultation bar.
 */
export function ClmLauncher() {
  const [shown, setShown] = React.useState(false);
  const { pathname } = useLocation();

  // Slide in a beat after load so it doesn't compete with the hero entrance.
  React.useEffect(() => {
    const id = window.setTimeout(() => setShown(true), 1200);
    return () => window.clearTimeout(id);
  }, []);

  if (pathname.startsWith("/blog/studio")) return null;

  return (
    <a
      href={site.clmUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group fixed bottom-[4.75rem] right-4 z-30 flex items-center gap-3 rounded-xl bg-primary px-4 py-3 text-primary-foreground shadow-[0_12px_32px_-12px_hsl(var(--primary)/0.55)] ring-1 ring-white/10",
        "transition-[transform,opacity,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-14px_hsl(var(--primary)/0.65)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
        "lg:bottom-6 lg:right-6 lg:gap-4 lg:px-5 lg:py-4",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <Scale aria-hidden className="h-5 w-5 shrink-0 text-accent lg:h-6 lg:w-6" strokeWidth={1.75} />
      <span className="flex flex-col leading-tight">
        <span className="text-sm font-semibold lg:text-base">{site.clmLauncher.label}</span>
        <span className="hidden text-[0.8125rem] text-accent lg:block">{site.clmLauncher.caption}</span>
      </span>
      <ExternalLink
        aria-hidden
        className="h-4 w-4 shrink-0 opacity-90 lg:ml-3 lg:h-5 lg:w-5"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}
