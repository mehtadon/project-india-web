import { Link } from "@inertiajs/react";

const base = "inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2 text-center text-sm font-medium disabled:cursor-wait disabled:opacity-60";
const styles = {
  primary: "bg-gray-900 text-white hover:bg-gray-700 dark:bg-gray-100 dark:text-gray-900 dark:hover:bg-gray-300",
  secondary:
    "border border-gray-300 text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800",
};

// `to` is a page of this app, `href` is a file or another site, and neither makes a real button.
export default function Button({ to, href, variant = "primary", className = "", children, ...props }) {
  const classes = `${base} ${styles[variant]} ${className}`;

  if (to) return <Link href={to} className={classes}>{children}</Link>;
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>{children}</a>;
  return <button type="button" className={classes} {...props}>{children}</button>;
}
