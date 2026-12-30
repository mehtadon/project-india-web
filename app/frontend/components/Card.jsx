import { Link } from "@inertiajs/react";
import Icon from "./Icon";

const tones = {
  plain: "bg-page border-line",
  sunk: "bg-subtle border-transparent",
  ink: "bg-ink-soft border-ink-line",
  danger: "bg-page border-danger-line",
};

// The one box. Use it for things people act on, and for forms; everything else is separated by lines.
// `tone`: plain, sunk (gray, for asides), ink (about the reader) or danger (for deleting something).
// With `to`, the whole card is a link, named by `linkLabel` or its heading.
// `flush` removes the padding, for a list inside the card.
export default function Card({ as: Tag = "div", tone = "plain", to, flush = false, className = "", children, ...props }) {
  const hover = to ? "transition-[border-color,box-shadow] hover:border-line-input hover:shadow-1 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-ink" : "";
  return (
    <Tag className={`relative rounded-lg border ${tones[tone]} ${flush ? "overflow-hidden" : "p-5 sm:p-6"} ${hover} ${className}`} {...props}>
      {children}
    </Tag>
  );
}

// The link that makes a whole card clickable. Put it on the card's title.
export function CardLink({ to, children }) {
  return <Link href={to} className="text-inherit no-underline after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none">{children}</Link>;
}

// An icon in a small square, at the top of a card that offers a choice.
export function CardIcon({ name }) {
  return <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-[12px] border border-line bg-page text-fg-2"><Icon name={name} /></span>;
}
