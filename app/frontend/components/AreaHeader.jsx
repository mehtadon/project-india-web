import { Link, usePage } from "@inertiajs/react";
import Badge from "./Badge";
import Button from "./Button";
import Crumbs from "./Crumbs";
import Heading from "./Heading";
import Icon from "./Icon";
import Notice from "./Notice";
import PageContainer from "./PageContainer";
import { formatNumber, t, tParts } from "../lib/i18n";

const TABS = { ideas: "", manifesto: "/manifesto", candidates: "/candidates", events: "/events" };

// The top of an area's four pages: where it is, its name, how many joined, and its tabs.
// `residentsCount` and `registration` are shown when the page has them. `manages` links to looking after it.
export default function AreaHeader({ place, current, residentsCount, registration, manages = false }) {
  const { currentUser } = usePage().props;
  const mine = currentUser?.place.id === place.id;

  return (
    <div>
      <PageContainer space="none" className="flex flex-col gap-5 pt-8">
        {place.parentName && <Crumbs items={[{ label: place.parentName }]} label={t("common.where")} />}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Heading level={1}>{place.name}</Heading>
            {mine && <Badge tone="ink" mark>{t("area.yours")}</Badge>}
          </div>
          {manages && <Button to={`/places/${place.id}/manage`} variant="secondary" size="s">{t("manage.link")}</Button>}
        </div>
        {(residentsCount !== undefined || registration) && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 type-small text-fg-2">
            {residentsCount !== undefined && (
              <span className="inline-flex items-center gap-2">
                <Icon name="users" size="s" />
                {tParts("area.joined", { count: <strong className="font-semibold text-fg">{formatNumber(residentsCount)}</strong> })}
              </span>
            )}
            {residentsCount !== undefined && registration && <span aria-hidden="true" className="hidden text-fg-off sm:inline">·</span>}
            {registration && <span>{t("registration.summary", registration)}</span>}
          </div>
        )}
        {place.pending && <Notice tone="caution" icon="clock">{t("ideas.pending")}</Notice>}
      </PageContainer>
      <PageContainer space="none" className="mt-5">
        <nav aria-label={t("area.tabs", { place: place.name })} className="flex gap-1 overflow-x-auto border-b border-line [scrollbar-width:none]">
          {Object.entries(TABS).map(([tab, path]) => (
            <Link
              key={tab}
              href={`/places/${place.id}${path}`}
              aria-current={tab === current ? "page" : undefined}
              className="relative inline-flex h-12 shrink-0 items-center px-3 text-base leading-5 font-semibold whitespace-nowrap text-fg-2 no-underline hover:text-fg aria-[current]:text-fg aria-[current]:after:absolute aria-[current]:after:inset-x-3 aria-[current]:after:-bottom-px aria-[current]:after:h-[3px] aria-[current]:after:rounded-t-[3px] aria-[current]:after:bg-ink"
            >
              {t(`tabs.${tab}`)}
            </Link>
          ))}
        </nav>
      </PageContainer>
    </div>
  );
}
