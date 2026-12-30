import { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import Field from "./Field";
import Text from "./Text";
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
        {ready && found.places.length === 0 && <Text tone="muted" size="small" className="mt-2">{t("ideas.noAreas")}</Text>}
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
