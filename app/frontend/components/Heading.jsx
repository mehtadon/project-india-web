const sizes = {
  hero: "type-d1",
  display: "type-d2",
  page: "type-h1",
  section: "type-h2",
  sub: "type-h3",
  card: "type-h4",
  label: "type-label",
  over: "type-over",
};
const defaultSizes = { 1: "page", 2: "section", 3: "sub", 4: "card", 5: "card" };
const tones = { body: "text-fg", soft: "text-fg-2", muted: "text-fg-3" };

// `level` is the heading's place in the page outline. Its look follows from that unless `size` is given:
// hero (home only), display (big page titles), page, section, sub, card, label or over (small capitals).
export default function Heading({ level = 2, size = defaultSizes[level], tone = "body", id, className = "", children }) {
  const Tag = `h${level}`;
  return <Tag id={id} className={`break-words ${tones[tone]} ${sizes[size]} ${className}`}>{children}</Tag>;
}
