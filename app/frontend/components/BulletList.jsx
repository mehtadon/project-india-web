import Icon from "./Icon";

const looks = {
  bullets: ["flex flex-col gap-2 pl-6 list-disc", "pl-1"],
  numbers: ["flex flex-col gap-2 pl-6 list-decimal", "pl-1"],
  ruled: ["", "border-t border-line py-3.5 last:border-b"],
  ticks: ["", "flex items-start gap-3 border-t border-line py-3 last:border-b"],
};

// A list of short items. `look`: bullets (the default), numbers, ruled (a line between items)
// or ticks (things to have ready, each with a tick).
export default function BulletList({ items, look = "bullets", className = "" }) {
  const Tag = look === "numbers" ? "ol" : "ul";
  const [list, item] = looks[look];
  return (
    <Tag className={`break-words ${list} ${className}`}>
      {items.map((text, i) => (
        <li key={i} className={item}>
          {look === "ticks" && <Icon name="check-circle" className="mt-1 text-ink-text" />}
          {look === "ticks" ? <span className="min-w-0">{text}</span> : text}
        </li>
      ))}
    </Tag>
  );
}
