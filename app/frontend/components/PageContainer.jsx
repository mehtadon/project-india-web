const widths = { wide: "max-w-[1200px]", medium: "max-w-[960px]", text: "max-w-[800px]", form: "max-w-[640px]", narrow: "max-w-[520px]" };
const spaces = {
  none: "",
  s: "py-7 sm:py-9 lg:py-10",
  m: "py-12 sm:py-16 lg:py-20",
  l: "py-16 sm:py-[88px] lg:py-28",
};

// The width and outer spacing of a part of a page. `width`: wide (the default), medium, text, form or narrow.
// `space` is the room above and below: none, s, m (the default) or l. `className` may add spacing.
export default function PageContainer({ as: Tag = "div", width = "wide", space = "m", className = "", children, ...props }) {
  return <Tag className={`mx-auto w-full px-5 sm:px-8 lg:px-14 ${widths[width]} ${spaces[space]} ${className}`} {...props}>{children}</Tag>;
}
