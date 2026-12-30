import { Fragment } from "react";
import { Link } from "@inertiajs/react";

// Where a page sits: area, then section. `items` are { to, label }, or just { label } for text.
export default function Crumbs({ items, label }) {
  return (
    <nav aria-label={label} className="flex flex-wrap items-center gap-1.5 type-small leading-5 text-fg-3">
      {items.map((item, i) => (
        <Fragment key={`${item.label}-${i}`}>
          {i > 0 && <span aria-hidden="true" className="text-fg-off">/</span>}
          {item.to ? <Link href={item.to} className="text-fg-2 no-underline hover:underline">{item.label}</Link> : <span>{item.label}</span>}
        </Fragment>
      ))}
    </nav>
  );
}
