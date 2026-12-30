import { Link } from "@inertiajs/react";
import Icon from "./Icon";

// A link that leads somewhere, with an arrow: on to the next thing, or `back` to where the reader came from.
// `icon` replaces the arrow before the text. `muted` is for a link above a page title.
export default function ArrowLink({ to, href, back = false, icon, muted = false, small = false, className = "", children }) {
  const classes = `group inline-flex max-w-full items-center gap-1.5 font-semibold no-underline hover:text-ink-text ${muted ? "text-fg-2" : "text-fg"} ${small ? "type-small" : ""} ${className}`;
  const arrow = (name) => <Icon name={name} size="s" className="transition-transform group-hover:translate-x-[3px]" />;
  const content = (
    <>
      {back ? <Icon name="arrow-left" size="s" /> : icon && <Icon name={icon} size="s" />}
      <span className="min-w-0">{children}</span>
      {!back && !icon && arrow(href ? "external" : "arrow-right")}
    </>
  );

  if (to) return <Link href={to} className={classes}>{content}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>{content}</a>;
}
