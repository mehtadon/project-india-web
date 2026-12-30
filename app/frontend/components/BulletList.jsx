export default function BulletList({ items, ordered = false, className = "" }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`space-y-1 pl-6 leading-relaxed break-words text-gray-700 dark:text-gray-300 ${ordered ? "list-decimal" : "list-disc"} ${className}`}>
      {items.map((item, i) => <li key={i}>{item}</li>)}
    </Tag>
  );
}
