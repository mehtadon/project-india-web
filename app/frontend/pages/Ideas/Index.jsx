import { useEffect, useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import Button from "../../components/Button";
import Field from "../../components/Field";
import IdeaList from "../../components/IdeaList";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { t } from "../../lib/i18n";

function AreaSearch() {
  const [query, setQuery] = useState("");
  const [found, setFound] = useState({ term: "", places: [] });
  const term = query.trim();

  useEffect(() => {
    if (term.length < 2) return;
    let current = true;
    const timer = setTimeout(() => {
      fetch(`/places?q=${encodeURIComponent(term)}`)
        .then((response) => (response.ok ? response.json() : []))
        .then((places) => current && setFound({ term, places }))
        .catch(() => {});
    }, 250);
    return () => { current = false; clearTimeout(timer); };
  }, [term]);

  const ready = term.length >= 2 && found.term === term;

  return (
    <div>
      <Field label={t("ideas.find")} type="search" placeholder={t("ideas.findPlaceholder")} value={query} onChange={(e) => setQuery(e.target.value)} />
      <div aria-live="polite">
        {ready && found.places.length === 0 && <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{t("ideas.noAreas")}</p>}
        {ready && found.places.length > 0 && (
          <ul className="mt-2 divide-y divide-gray-200 rounded-md border border-gray-200 dark:divide-gray-800 dark:border-gray-800">
            {found.places.map((place) => (
              <li key={place.id}>
                <Link href={`/places/${place.id}`} className="block px-3 py-3 hover:bg-gray-100 dark:hover:bg-gray-800">{place.fullName}</Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default function IdeasIndex({ ideas, pages }) {
  const { currentUser } = usePage().props;

  return (
    <PageContainer>
      <PageHeader title={t("ideas.title")} subtitle={t("ideas.intro")} />
      <div className="mb-10 space-y-5">
        {currentUser && (
          <div className="flex flex-col gap-3 rounded-lg border border-gray-200 bg-gray-50 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-gray-800 dark:bg-gray-900">
            <p>
              <span className="block text-sm text-gray-600 dark:text-gray-400">{t("ideas.yourArea")}</span>
              <Link href={`/places/${currentUser.place.id}`} className="font-semibold underline">{currentUser.place.fullName}</Link>
            </p>
            <Button to="/ideas/new">{t("ideas.share")}</Button>
          </div>
        )}
        <AreaSearch />
        {!currentUser && <Button to="/sign-up">{t("ideas.share")}</Button>}
      </div>
      <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">{t("ideas.latest")}</h2>
      <IdeaList ideas={ideas} pages={pages} path="/ideas" showPlace />
    </PageContainer>
  );
}
