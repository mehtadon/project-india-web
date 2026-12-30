// A full-width stripe of the page. `tone`: subtle (light gray) or contrast (dark, on a light page too).
export default function Band({ tone = "subtle", children }) {
  return <section className={tone === "contrast" ? "contrast bg-page text-fg" : "bg-subtle"}>{children}</section>;
}
