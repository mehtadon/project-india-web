// Labels with their values, between lines. `items` is a list of [label, value].
// `headings` name the two columns, from 640px wide.
export default function Facts({ items, headings, className = "" }) {
  const row = "grid-cols-1 gap-0.5 border-b border-line py-3.5 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-6";
  return (
    <dl className={`border-t border-line ${className}`}>
      {headings && (
        <div aria-hidden="true" className={`hidden sm:grid ${row}`}>
          {headings.map((heading) => <span key={heading} className="type-over text-fg-3">{heading}</span>)}
        </div>
      )}
      {items.map(([label, value]) => (
        <div key={label} className={`grid ${row}`}>
          <dt className="font-semibold break-words">{label}</dt>
          <dd className="break-words text-fg-2">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
