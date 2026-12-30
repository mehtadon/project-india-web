// Rows between lines, for lists of things that aren't cards. `ordered` numbers them for screen readers.
export default function List({ ordered = false, label, className = "", children }) {
  const Tag = ordered ? "ol" : "ul";
  return <Tag aria-label={label} className={className}>{children}</Tag>;
}

// One row of a List. `start` goes before the text, such as initials or a number, and `end` after it, such as buttons.
// `dim` is for rows that are left out. `tight` uses less space above and below.
export function Row({ start, end, tight = false, dim = false, className = "", children }) {
  return (
    <li className={`flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-line last:border-b ${tight ? "py-3.5" : "py-4"} ${className}`}>
      <div className="flex min-w-0 flex-1 basis-60 items-start gap-3">
        {start}
        <div className={`flex min-w-0 flex-1 flex-col ${start ? "" : "gap-1"} ${dim ? "text-fg-3" : ""}`}>{children}</div>
      </div>
      {end && <div className="flex flex-wrap items-center gap-2">{end}</div>}
    </li>
  );
}
