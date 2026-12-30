import { Link } from "@inertiajs/react";
import { t } from "../lib/i18n";

const TABS = { ideas: "", manifesto: "/manifesto", candidates: "/candidates", events: "/events" };

// The four pages of an area.
export default function PlaceTabs({ place, current }) {
  return (
    <nav aria-label={place.name} className="mb-8 border-b border-gray-200 dark:border-gray-800">
      <ul className="-mb-px flex flex-wrap gap-x-5">
        {Object.entries(TABS).map(([tab, path]) => (
          <li key={tab}>
            <Link
              href={`/places/${place.id}${path}`}
              aria-current={tab === current ? "page" : undefined}
              className={`block border-b-2 py-3 text-sm ${tab === current ? "border-gray-900 font-medium text-gray-900 dark:border-gray-100 dark:text-gray-100" : "border-transparent text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100"}`}
            >
              {t(`tabs.${tab}`)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
