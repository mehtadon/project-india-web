import { Link } from "@inertiajs/react";

const looks = {
  ink: "font-medium text-ink-text underline decoration-1 underline-offset-[3px] hover:decoration-2",
  quiet: "text-inherit no-underline hover:underline hover:underline-offset-[3px]",
};

// A link inside text. `to` is a page of this app, `href` is another site or a file.
// It's ink and underlined, or takes the look of the text around it when `quiet`. `small` is for a link on its own.
export default function TextLink({ to, href, quiet = false, small = false, className = "", children, ...props }) {
  const classes = `break-words ${quiet ? looks.quiet : looks.ink} ${small ? "type-small" : ""} ${className}`;
  if (to) return <Link href={to} className={classes} {...props}>{children}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>{children}</a>;
}
