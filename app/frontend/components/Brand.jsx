import { Link } from "@inertiajs/react";
import { t } from "../lib/i18n";

// The fingertip with the ink line put on it at the polling booth.
export function Mark({ className = "h-6 w-5", draw = false, label }) {
  return (
    <svg viewBox="0 0 20 24" className={`block shrink-0 ${className}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <path d="M3 22.5V10a7 7 0 0 1 14 0v12.5" className={`fill-none stroke-current [stroke-linecap:round] ${draw ? "stroke-1" : "stroke-[2.2]"}`} />
      <path d="M10 5.5v9" pathLength={1} className={`fill-none stroke-ink [stroke-linecap:round] ${draw ? "animate-ink-draw stroke-[2.2]" : "stroke-[3.6]"}`} />
    </svg>
  );
}

// The small ink bar that marks the reader's own area.
export function InkBar({ small = false, className = "" }) {
  return <span aria-hidden="true" className={`inline-block shrink-0 rounded-full bg-ink ${small ? "h-3 w-[3px]" : "h-4 w-1"} ${className}`} />;
}

// The big fingertip on the home page, with the ink line drawn on it. Shown from 1024px wide.
export function HeroMark() {
  return (
    <div className="hidden h-[420px] place-items-center rounded-[32px] bg-subtle text-fg lg:grid">
      <Mark draw className="h-[216px] w-[180px]" label={t("home.markLabel")} />
    </div>
  );
}

// The site's name with its mark, linking home.
export default function Brand() {
  return (
    <Link href="/" className="inline-flex items-center gap-2.5 font-display text-lg leading-6 font-bold tracking-[-0.01em] whitespace-nowrap text-fg no-underline [font-stretch:87.5%] sm:text-xl">
      <Mark />
      {t("site.name")}
    </Link>
  );
}
