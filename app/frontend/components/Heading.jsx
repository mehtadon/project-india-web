const sizes = {
  hero: "text-3xl font-bold tracking-tight text-balance sm:text-5xl",
  page: "text-3xl font-bold tracking-tight",
  section: "text-xl font-semibold",
  card: "text-base font-semibold",
};
const defaultSizes = { 1: "page", 2: "section", 3: "card" };

// `level` is the heading's place in the page outline. Its look follows from that unless `size` is given.
export default function Heading({ level = 2, size = defaultSizes[level], className = "", children }) {
  const Tag = `h${level}`;
  return <Tag className={`break-words text-gray-900 dark:text-gray-100 ${sizes[size]} ${className}`}>{children}</Tag>;
}
