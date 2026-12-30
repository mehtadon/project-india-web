import { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import Field from "./Field";
import Icon from "./Icon";
import { t } from "../lib/i18n";

// Finds an area by name as the reader types.
export default function AreaSearch() {
  const [query, setQuery] = useState("");
  const [found, setFound] = useState({ term: "", places: [] });
  const term = query.trim();

  useEffect(() => {
    if (term.length < 2) return;
    let current = true;
    const timer = setTimeout(() => {
      fetch(`/places?q=${encodeURIComponent(term)}`, { headers: { Accept: "application/json" } })
        .then((response) => (response.ok ? response.json() : []))
        .then((places) => current && setFound({ term, places }))
        .catch(() => {});
    }, 250);
    return () => { current = false; clearTimeout(timer); };
  }, [term]);

  const ready = term.length >= 2 && found.term === term;

  return (
    <div className="flex flex-col gap-3">
      <Field
        label={t("ideas.find")} large icon="search" type="search" autoComplete="off"
        placeholder={t("ideas.findPlaceholder")} value={query} onChange={(e) => setQuery(e.target.value)}
      />
      <div aria-live="polite">
        {ready && found.places.length === 0 && <p className="type-small text-fg-2">{t("ideas.noAreas")}</p>}
        {ready && found.places.length > 0 && (
          <ul aria-label={t("ideas.matches")} className="overflow-hidden rounded-lg border border-line bg-page">
            {found.places.map((place) => (
              <li key={place.id} className="border-b border-line last:border-b-0">
                <Link href={`/places/${place.id}`} className="flex items-center justify-between gap-3 px-[18px] py-3.5 text-fg no-underline hover:bg-subtle">
                  <span className="flex min-w-0 flex-col">
                    <span className="font-semibold break-words">{place.name}</span>
                    {place.parentName && <span className="type-small text-fg-3">{place.parentName}</span>}
                  </span>
                  <Icon name="chevron-right" className="text-fg-3" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
