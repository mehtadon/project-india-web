import { Link } from "@inertiajs/react";
import ArrowLink from "./ArrowLink";
import { formatDate, t } from "../lib/i18n";

const PostDate = ({ value }) => <p className="type-caption text-fg-3"><time dateTime={value}>{formatDate(value)}</time></p>;
const titleLink = "text-fg no-underline hover:underline hover:decoration-1 hover:underline-offset-3";

// The newest thought large, with its picture, then the others as rows.
export default function ThoughtList({ thoughts }) {
  const [first, ...rest] = thoughts;
  if (!first) return null;

  return (
    <div className="flex flex-col gap-12">
      <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-[72px]">
        {first.image && <img src={first.image} alt="" className="aspect-video w-full rounded-md bg-muted object-cover" />}
        <div className="flex flex-col gap-4">
          <PostDate value={first.date} />
          <h2 className="type-h1"><Link href={`/thoughts/${first.slug}`} className={titleLink}>{first.title}</Link></h2>
          <p className="type-lead text-fg-2">{first.description}</p>
          <ArrowLink to={`/thoughts/${first.slug}`} className="self-start">
            {t("thoughts.read")}<span className="sr-only">: {first.title}</span>
          </ArrowLink>
        </div>
      </article>
      {rest.length > 0 && (
        <ul>
          {rest.map((thought) => (
            <li key={thought.slug} className="flex items-start gap-8 border-t border-line py-7 last:border-b">
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <PostDate value={thought.date} />
                <h2 className="type-h2"><Link href={`/thoughts/${thought.slug}`} className={titleLink}>{thought.title}</Link></h2>
                <p className="max-w-[36em] text-fg-2">{thought.description}</p>
              </div>
              {thought.image && <img src={thought.image} alt="" loading="lazy" className="hidden aspect-video w-[200px] shrink-0 rounded-md bg-muted object-cover sm:block" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
