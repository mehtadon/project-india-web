import Heading from "./Heading";
import Text from "./Text";

// A titled part of a page. `divided` draws a line above it.
export default function Section({ title, intro, divided = false, id, className = "", children }) {
  return (
    <section id={id} className={`mt-10 scroll-mt-6 ${divided ? "border-t border-gray-200 pt-6 dark:border-gray-800" : ""} ${className}`}>
      <Heading className={intro ? "mb-2" : "mb-4"}>{title}</Heading>
      {intro && <Text tone="muted" className="mb-4">{intro}</Text>}
      {children}
    </section>
  );
}
