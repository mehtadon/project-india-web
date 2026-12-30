const layouts = {
  // The main column with a 360px column beside it, such as a vote panel.
  aside: "lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-[72px]",
  // Two equal halves.
  half: "lg:grid-cols-2 lg:gap-[72px]",
  // A title on the left and its text on the right.
  head: "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-[72px]",
};

// Two columns from 1024px wide, one above the other on smaller screens.
// Put the column that comes first on a phone first. `align` lines the columns up: start or center.
// With `asideFirst`, the first child is the narrow column: first on a phone, on the right from 1024px.
// `gap` is the room between the columns when they are one above the other: m (32px) or l (48px).
export default function Split({ layout = "aside", align = "start", asideFirst = false, gap = "m", className = "", children }) {
  const order = asideFirst ? "lg:[&>*:first-child]:col-start-2 lg:[&>*:first-child]:row-start-1 lg:[&>*:nth-child(2)]:col-start-1 lg:[&>*:nth-child(2)]:row-start-1" : "";
  return <div className={`grid grid-cols-1 ${gap === "l" ? "gap-12" : "gap-8"} ${align === "center" ? "items-center" : "items-start"} ${layouts[layout]} ${order} ${className}`}>{children}</div>;
}

// A column that stays in view while the page scrolls, on wide screens. Its parts are 24px apart.
export function Sticky({ as: Tag = "div", className = "", children, ...props }) {
  return <Tag className={`flex min-w-0 flex-col gap-6 lg:sticky lg:top-6 ${className}`} {...props}>{children}</Tag>;
}
