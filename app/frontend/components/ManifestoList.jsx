import { Link } from "@inertiajs/react";
import ArrowLink from "./ArrowLink";
import { ProgressBadge } from "./Badge";
import Count from "./Count";
import Track from "./Track";
import { t, tParts } from "../lib/i18n";

export function answersText({ yes, partly, no }) {
  if (yes + partly + no === 0) return t("manifesto.noAnswers");
  return t("manifesto.answers", { yes, partly, no });
}

// How many points are done, with one segment per point, in vote order.
export function ManifestoProgress({ items }) {
  const done = items.filter((item) => item.progress === "done").length;
  return (
    <section aria-label={t("manifesto.progressLabel")} className="flex flex-col gap-4 rounded-lg bg-subtle p-5 sm:p-6">
      <p className="type-h3">{tParts("manifesto.done", { done: <Count tone="ink" className="text-[length:inherit]">{done}</Count>, total: items.length })}</p>
      <Track on={items.map((item) => item.progress === "done")} />
    </section>
  );
}

// The points of a manifesto, numbered in vote order.
export default function ManifestoList({ items }) {
  return (
    <ol aria-label={t("manifesto.points")}>
      {items.map((item) => (
        <li key={item.id} className="grid grid-cols-[40px_minmax(0,1fr)] gap-4 border-t border-line py-5 last:border-b sm:grid-cols-[48px_minmax(0,1fr)] sm:gap-5 sm:py-6">
          <Count size="l" tone="muted">{item.position}</Count>
          <div className="flex min-w-0 flex-col gap-3">
            <h3 className="font-display text-[19px] leading-[25px] font-semibold text-pretty sm:text-[21px] sm:leading-[27px]">
              <Link href={`/demands/${item.id}`} className="text-fg no-underline hover:underline hover:decoration-1 hover:underline-offset-3">{item.title}</Link>
            </h3>
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-sm leading-5 text-fg-3">
              <ProgressBadge progress={item.progress} />
              {item.answers && <span>{answersText(item.answers)}</span>}
              {item.ideaId && <ArrowLink to={`/ideas/${item.ideaId}`} small>{t("manifesto.discussion")}</ArrowLink>}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
