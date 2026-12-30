import { useId } from "react";
import Heading from "./Heading";
import Text from "./Text";

// A titled part of a page. `size` is the title's look: section (the default), sub or card.
// `action` sits at the end of the title's line. `divided` draws a line above it, for a run of short sections.
export default function Section({ title, intro, level = 2, size, action, divided = false, id, className = "", children }) {
  const headingId = useId();
  return (
    <section id={id} aria-labelledby={headingId} className={`flex flex-col ${size === "sub" || size === "card" ? "gap-3" : "gap-5"} ${divided ? "border-t border-line pt-6 pb-8" : ""} ${className}`}>
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Heading id={headingId} level={level} size={size}>{title}</Heading>
          {action}
        </div>
        {intro && <Text tone="soft" className="max-w-[40em]">{intro}</Text>}
      </div>
      {children}
    </section>
  );
}
