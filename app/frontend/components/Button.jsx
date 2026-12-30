import { Link } from "@inertiajs/react";
import Icon from "./Icon";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full border text-center font-semibold no-underline transition-colors cursor-pointer " +
  "disabled:cursor-not-allowed disabled:border-transparent disabled:bg-muted disabled:text-fg-off aria-busy:cursor-wait";
const variants = {
  primary: "border-transparent bg-ink text-on-ink hover:bg-ink-hover",
  secondary: "bg-page text-fg border-line-input hover:bg-subtle hover:border-fg",
  tonal: "border-transparent bg-muted text-fg hover:bg-line-strong",
  quiet: "border-transparent text-fg hover:bg-muted",
  // A quiet button for something rarely needed, such as reporting a post.
  muted: "border-transparent text-fg-3 hover:bg-muted hover:text-fg",
  danger: "border-transparent bg-danger text-on-danger hover:bg-danger-hover",
  dangerQuiet: "border-transparent text-danger hover:bg-danger-soft",
  // The reader's own choice, such as their vote.
  chosen: "bg-ink-soft border-ink text-ink-text",
};
const sizes = {
  s: "min-h-11 sm:min-h-10 py-1.5 text-[15px] leading-5",
  m: "min-h-12 py-2 text-base leading-5",
  l: "min-h-14 py-3 text-[17px] leading-5",
};
const padding = { s: "px-4", m: "px-[22px]", l: "px-7" };
const quietPadding = "px-3.5";
const iconOnly = { s: "w-11 sm:w-10 px-0", m: "w-12 px-0", l: "w-14 px-0" };

// `tight` uses less room at the sides, for two buttons side by side in a narrow box.
export function buttonClasses({ variant = "primary", size = "m", block = false, tight = false, label, className = "" } = {}) {
  const quiet = ["quiet", "muted", "dangerQuiet"].includes(variant);
  const pad = label ? iconOnly[size] : quiet || tight ? quietPadding : padding[size];
  return `${base} ${variants[variant]} ${sizes[size]} ${pad} ${block ? "w-full" : ""} ${className}`;
}

// Every button and button-like link.
// `to` is a page of this app (with `method` for a link that changes something), `href` is a file or another site.
// `icon` goes before the text and `iconEnd` after it. With `label` and no children it's an icon button.
// `busy` shows that a form is being sent.
export default function Button({ to, href, method, variant, size, block, tight, icon, iconEnd, label, busy = false, className, children, ...props }) {
  const classes = buttonClasses({ variant, size, block, tight, label, className });
  const iconSize = size === "l" ? "m" : "s";
  const content = (
    <>
      {busy ? <span aria-hidden="true" className="size-[18px] animate-spin rounded-full border-2 border-current border-r-transparent opacity-80" />
        : icon && <Icon name={icon} size={label ? "m" : iconSize} />}
      {children}
      {iconEnd && <Icon name={iconEnd} size={iconSize} />}
    </>
  );

  if (to) {
    return <Link href={to} method={method} as={method ? "button" : "a"} aria-label={label} className={classes} {...props}>{content}</Link>;
  }
  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={classes} {...props}>{content}</a>;
  }
  return <button type="button" aria-label={label} aria-busy={busy || undefined} className={classes} {...props}>{content}</button>;
}
