import { Link } from "@inertiajs/react";
import Heading from "./Heading";

// The one box used everywhere. With `to`, the whole card is a link named by its `title`.
// `quiet` gives it a gray background, for asides rather than items in a list.
export default function Card({ as: Tag = "li", to, title, level = 3, quiet = false, className = "", children }) {
  const look = quiet ? "bg-gray-50 dark:bg-gray-900" : "";
  const hover = to ? "hover:border-gray-400 dark:hover:border-gray-600" : "";

  return (
    <Tag className={`relative space-y-2 rounded-lg border border-gray-200 p-4 dark:border-gray-800 ${look} ${hover} ${className}`}>
      {title && <Heading level={level} size="card">{to ? <Link href={to} className="after:absolute after:inset-0">{title}</Link> : title}</Heading>}
      {children}
    </Tag>
  );
}
