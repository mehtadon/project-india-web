// A row of segments: the phases from Open to Done, or the points of a manifesto.
// `on` says which segments are filled. `labels` go under them, with the one at `current` in bold.
export default function Track({ on, labels, current }) {
  const columns = { gridTemplateColumns: `repeat(${on.length}, minmax(0, 1fr))` };
  return (
    <div aria-hidden="true">
      <div className="grid gap-1" style={columns}>
        {on.map((filled, i) => <i key={i} className={`block h-1.5 rounded-full ${filled ? "bg-ink" : "bg-muted"}`} />)}
      </div>
      {labels && (
        <div className="mt-2 grid gap-1 type-caption leading-4 text-fg-3" style={columns}>
          {labels.map((label, i) => <span key={label} className={`break-words ${i === current ? "font-semibold text-fg" : ""}`}>{label}</span>)}
        </div>
      )}
    </div>
  );
}
