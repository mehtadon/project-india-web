// A bar of how many are for and against, or how full something is.
// `value` fills in ink, `against` in gray, both out of `max` (the sum of both by default).
// It's a picture of numbers that are always written next to it, so screen readers skip it.
export default function Meter({ value, against = 0, max = value + against, size = "m" }) {
  const share = (n) => `${max > 0 ? (n / max) * 100 : 0}%`;
  return (
    <div aria-hidden="true" className={`flex gap-[3px] overflow-hidden rounded-full bg-muted ${size === "s" ? "h-1.5" : "h-2"}`}>
      {value > 0 && <span className="rounded-full bg-ink" style={{ width: share(value) }} />}
      {against > 0 && <span className="rounded-full bg-fg-3" style={{ width: share(against) }} />}
    </div>
  );
}
