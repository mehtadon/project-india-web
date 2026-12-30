// A thin line between parts of a page.
export default function Rule({ className = "" }) {
  return <hr className={`h-px border-0 bg-line ${className}`} />;
}
