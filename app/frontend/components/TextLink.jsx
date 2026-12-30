import { Link } from "@inertiajs/react";

// An underlined link. `to` is a page of this app, `href` is another site.
// It takes the colour of the text around it, or stands out when `strong`.
export default function TextLink({ to, href, strong = false, small = false, className = "", children, ...props }) {
  const classes = `break-words underline ${strong ? "font-semibold text-gray-900 dark:text-gray-100" : "hover:text-gray-900 dark:hover:text-gray-100"} ${small ? "inline-block max-w-full py-1 text-sm" : ""} ${className}`;

  if (to) return <Link href={to} className={classes} {...props}>{children}</Link>;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...props}>{children}</a>;
}
