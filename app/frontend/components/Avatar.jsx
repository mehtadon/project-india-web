const sizes = {
  s: "size-7 text-xs",
  m: "size-9 text-sm",
  default: "size-10 text-[15px]",
  l: "size-16 text-[22px]",
  xl: "size-24 text-[32px]",
};

export function initials(name = "") {
  return name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
}

// A person's initials in a circle. We never show people's photos. `you` marks the reader.
export default function Avatar({ name, size = "default", you = false, className = "" }) {
  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full font-display leading-none font-semibold tracking-[0.02em] ${you ? "bg-ink-soft text-ink-text" : "bg-muted text-fg-2"} ${sizes[size]} ${className}`}>
      {initials(name)}
    </span>
  );
}
