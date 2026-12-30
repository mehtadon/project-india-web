import { Link } from "@inertiajs/react";
import { PhaseBadge } from "./Badge";
import EmptyState from "./EmptyState";
import Icon from "./Icon";
import Meter from "./Meter";
import Pager from "./Pager";
import { formatDay, t } from "../lib/i18n";

// How many want an idea, in a small box at the start of its row.
function Score({ idea }) {
  return (
    <p className="flex flex-col items-center gap-0.5 rounded-sm bg-subtle pt-1.5 pb-1">
      <span className="font-display text-[22px] leading-[26px] font-bold tabular-nums">{idea.supportsCount}</span>
      <span className="text-[11px] leading-[14px] font-semibold tracking-[0.04em] text-fg-3">{t("votes.want")}</span>
    </p>
  );
}

// An idea's title as a link, in the display face. `small` is for tight lists.
export function IdeaLink({ idea, to = `/ideas/${idea.id}`, small = false }) {
  const size = small ? "text-lg leading-6" : "text-[19px] leading-[25px] sm:text-[21px] sm:leading-[27px]";
  return <Link href={to} className={`font-display font-semibold text-pretty text-fg no-underline hover:underline hover:decoration-1 hover:underline-offset-3 ${size}`}>{idea.title}</Link>;
}

// One idea in a list: its title, where and what it's about, how far it has come.
// `showPlace` names the area, for lists from many areas. `meter` adds the votes bar on wide screens.
// `children` go under the details, such as a link to update the idea.
export function IdeaRow({ idea, showPlace = false, meter = false, headingLevel = 3, children }) {
  const Title = `h${headingLevel}`;
  return (
    <li className="grid grid-cols-[52px_minmax(0,1fr)] gap-4 border-t border-line py-5 last:border-b sm:grid-cols-[60px_minmax(0,1fr)] sm:gap-5 sm:py-6">
      <Score idea={idea} />
      <div className="flex items-start gap-6">
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Title><IdeaLink idea={idea} /></Title>
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-sm leading-5 text-fg-3">
            {showPlace && <span className="inline-flex items-center gap-1.5"><Icon name="pin" size="s" />{idea.place.fullName}</span>}
            <span>{t(`topics.${idea.topic}`)}</span>
            <PhaseBadge phase={idea.phase} />
            {showPlace ? <span>{formatDay(idea.createdAt)}</span> : (
              <span className="inline-flex items-center gap-1.5"><Icon name="comment" size="s" />{t("ideas.comments", { count: idea.commentsCount })}</span>
            )}
          </div>
          {children}
        </div>
        {meter && (
          <div className="hidden w-[180px] shrink-0 flex-col gap-2 pt-1.5 lg:flex">
            <Meter value={idea.supportsCount} against={idea.opposesCount} size="s" />
            <p className="type-caption text-fg-3">{t("votes.short", { for: idea.supportsCount, against: idea.opposesCount })}</p>
          </div>
        )}
      </div>
    </li>
  );
}

// A list of ideas, with pages. `path` is the page the list is on, for the pager.
// `empty` is what to say when there are none, and `emptyAction` what the reader can do about it.
// `extra(idea)` adds something under each idea.
export default function IdeaList({ ideas, pages, path, showPlace = false, meter = false, headingLevel, empty, emptyAction, extra }) {
  if (ideas.length === 0) return <EmptyState action={emptyAction}>{empty || t("ideas.none")}</EmptyState>;

  return (
    <div className="flex flex-col gap-6">
      <ol>
        {ideas.map((idea) => <IdeaRow key={idea.id} idea={idea} showPlace={showPlace} meter={meter} headingLevel={headingLevel}>{extra?.(idea)}</IdeaRow>)}
      </ol>
      <Pager pages={pages} path={path} />
    </div>
  );
}
