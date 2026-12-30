import { router, usePage } from "@inertiajs/react";
import Button from "./Button";
import Count from "./Count";
import Icon from "./Icon";
import Meter from "./Meter";
import TextLink from "./TextLink";
import { t } from "../lib/i18n";

export function votesText({ supportsCount, opposesCount }) {
  return [t("votes.for", { count: supportsCount }), opposesCount > 0 && t("votes.against", { count: opposesCount })].filter(Boolean).join(" · ");
}

function Note({ icon, children }) {
  return (
    <p className="flex items-start gap-2 type-small text-fg-2">
      {icon && <Icon name={icon} size="s" className="mt-1" />}
      <span className="min-w-0">{children}</span>
    </p>
  );
}

// How many people want an idea, and the reader's own vote. `vote` is 1, -1 or nothing.
// Only people who live in the idea's area can vote, and only while it's open to votes.
export default function VotePanel({ idea, vote, localVotersCount }) {
  const { currentUser } = usePage().props;
  const url = `/ideas/${idea.id}/vote`;
  const choose = (value) => (vote === value ? router.delete(url, { preserveScroll: true }) : router.post(url, { value }, { preserveScroll: Boolean(currentUser) }));
  const livesHere = !currentUser || currentUser.place.id === idea.place.id;
  const canVote = !idea.closed && livesHere;
  const voteButton = (value, label, icon) => (
    <Button
      variant={vote === value ? "chosen" : value === 1 && !vote ? "primary" : "secondary"}
      icon={vote === value ? "check" : icon} aria-pressed={vote === value} onClick={() => choose(value)} tight
    >
      {label}
    </Button>
  );

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-line bg-page p-5">
      <div className="flex items-end justify-between gap-4">
        <p className="flex flex-col gap-1">
          <Count size="xl" tone={vote === 1 ? "ink" : "body"}>{idea.supportsCount}</Count>
          <span className="type-small text-fg-2">{t("votes.wantLabel", { count: idea.supportsCount })}</span>
        </p>
        <p className="flex flex-col items-end gap-1 text-right">
          <Count size="m" tone="soft">{idea.opposesCount}</Count>
          <span className="type-small text-fg-3">{t("votes.againstLabel", { count: idea.opposesCount })}</span>
        </p>
      </div>
      <Meter value={idea.supportsCount} against={idea.opposesCount} />
      {localVotersCount > 0 && <Note icon="users">{t("votes.local", { count: localVotersCount })}</Note>}
      {idea.closed && <Note icon="lock">{t("votes.closed")}</Note>}
      {!idea.closed && !livesHere && <Note icon="pin">{t("votes.otherArea", { place: idea.place.name })}</Note>}
      {canVote && (
        <div className="grid grid-cols-2 gap-2">
          {voteButton(1, t("votes.yes"), "up")}
          {voteButton(-1, t("votes.no"), "down")}
        </div>
      )}
      {canVote && vote === -1 && <p className="type-caption text-fg-3">{t("votes.sayWhy")}</p>}
      {canVote && vote === 1 && currentUser && [null, undefined, "not_yet"].includes(currentUser.voterRegistration) && (
        <div className="flex flex-col gap-1 rounded-md bg-subtle px-3.5 py-3 type-small">
          <p>{t("votes.shiftNote")}</p>
          {currentUser.voterRegistration === "not_yet" && <p className="text-fg-2"><TextLink to="/shift-your-vote">{t("home.shift")}</TextLink></p>}
          {!currentUser.voterRegistration && <p className="text-fg-2">{t("votes.tellUs")} <TextLink to="/account">{t("votes.tellUsLink")}</TextLink></p>}
        </div>
      )}
    </div>
  );
}
