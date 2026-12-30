import { Link } from "@inertiajs/react";
import Button from "./Button";
import { t } from "../lib/i18n";

// `path` is the page the list is on, used by the previous and next buttons.
export default function IdeaList({ ideas, pages, path, showPlace = false }) {
  if (ideas.length === 0) return <p className="text-gray-600 dark:text-gray-400">{t("ideas.none")}</p>;

  return (
    <>
      <ul className="space-y-3">
        {ideas.map((idea) => (
          <li key={idea.id} className="relative rounded-lg border border-gray-200 p-4 hover:border-gray-400 dark:border-gray-800 dark:hover:border-gray-600">
            <h3 className="font-semibold break-words text-gray-900 dark:text-gray-100">
              <Link href={`/ideas/${idea.id}`} className="after:absolute after:inset-0">{idea.title}</Link>
            </h3>
            {showPlace && <p className="text-sm text-gray-600 dark:text-gray-400">{idea.place.fullName}</p>}
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {[t(`topics.${idea.topic}`), t("ideas.supports", { count: idea.supportsCount }), t("ideas.comments", { count: idea.commentsCount })].join(" · ")}
            </p>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex gap-3">
        {pages.page > 1 && <Button to={`${path}?page=${pages.page - 1}`} variant="secondary">{t("common.previous")}</Button>}
        {pages.next && <Button to={`${path}?page=${pages.next}`} variant="secondary">{t("common.next")}</Button>}
      </div>
    </>
  );
}
