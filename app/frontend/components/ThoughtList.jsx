import { Link } from "@inertiajs/react";
import Heading from "./Heading";
import Text from "./Text";
import { formatDate } from "../lib/i18n";

export default function ThoughtList({ thoughts }) {
  return (
    <div className="space-y-8">
      {thoughts.map((thought) => (
        <article key={thought.slug} className="group relative flex flex-col gap-3 sm:flex-row sm:gap-6">
          {thought.image && (
            <img src={thought.image} alt="" loading="lazy" className="h-44 w-full shrink-0 rounded-lg object-cover grayscale transition group-hover:grayscale-0 sm:h-32 sm:w-44" />
          )}
          <div className="flex flex-col justify-center gap-1">
            <Heading className="group-hover:underline"><Link href={`/thoughts/${thought.slug}`} className="after:absolute after:inset-0">{thought.title}</Link></Heading>
            <Text tone="muted" size="small">{formatDate(thought.date)}</Text>
            <Text tone="muted">{thought.description}</Text>
          </div>
        </article>
      ))}
    </div>
  );
}
