import { Link } from "@inertiajs/react";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { formatDate, t } from "../../lib/i18n";

export default function ThoughtsIndex({ thoughts }) {
  return (
    <PageContainer>
      <PageHeader title={t("thoughts.title")} subtitle={t("thoughts.intro")} />
      <div className="space-y-8">
        {thoughts.map((thought) => (
          <article key={thought.slug} className="group relative flex flex-col gap-3 sm:flex-row sm:gap-6">
            {thought.image && (
              <img src={thought.image} alt="" loading="lazy" className="h-44 w-full shrink-0 rounded-lg object-cover grayscale transition group-hover:grayscale-0 sm:h-32 sm:w-44" />
            )}
            <div className="flex flex-col justify-center">
              <h2 className="mb-1 text-xl font-semibold text-gray-900 group-hover:underline dark:text-gray-100">
                <Link href={`/thoughts/${thought.slug}`} className="after:absolute after:inset-0">{thought.title}</Link>
              </h2>
              <p className="mb-1 text-sm text-gray-500 dark:text-gray-400">{formatDate(thought.date)}</p>
              <p className="leading-relaxed text-gray-600 dark:text-gray-400">{thought.description}</p>
            </div>
          </article>
        ))}
      </div>
    </PageContainer>
  );
}
