import { Link } from "@inertiajs/react";
import Avatar from "./Avatar";
import Badge, { StanceBadge } from "./Badge";
import Card, { CardLink } from "./Card";
import Count from "./Count";
import Icon from "./Icon";
import { Row } from "./List";
import { t } from "../lib/i18n";

// Every candidate is shown the same way: name, then party or "Independent", then status.
export function candidateDetails(candidate) {
  return [candidate.party || t("candidates.independent"), candidate.status !== "approved" && t(`candidates.status.${candidate.status}`)].filter(Boolean).join(" · ");
}

// A candidate in a grid of cards. The whole card leads to their page.
export function CandidateCard({ candidate }) {
  return (
    <Card as="li" to={`/candidates/${candidate.id}`} className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <Avatar name={candidate.name} size="l" />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3 className="type-h3"><CardLink to={`/candidates/${candidate.id}`}>{candidate.name}</CardLink></h3>
          <p className="type-small text-fg-2">{candidateDetails(candidate)}</p>
        </div>
        {!candidate.joined && <Badge tone="dash" className="max-sm:hidden">{t("candidates.notJoined")}</Badge>}
      </div>
      <hr className="h-px border-0 bg-line" />
      {candidate.joined ? (
        <p aria-hidden="true" className="inline-flex items-center gap-1.5 self-end font-semibold">
          {t("candidates.seeAnswers")}<Icon name="arrow-right" size="s" />
        </p>
      ) : (
        <>
          <Badge tone="dash" className="sm:hidden">{t("candidates.notJoined")}</Badge>
          <p className="type-small text-fg-2">{t("candidates.notJoinedNote")}</p>
        </>
      )}
    </Card>
  );
}

// A candidate as a row of a List: initials, name and details. `children` go at the end of the row, such as buttons.
export function CandidateRow({ candidate, size = "m", children }) {
  return (
    <Row start={<Avatar name={candidate.name} size={size} />} end={children} className="[&>div:first-child]:items-center">
      <Link href={`/candidates/${candidate.id}`} className="font-semibold break-words text-fg no-underline hover:underline hover:underline-offset-3">{candidate.name}</Link>
      <span className="type-small text-fg-3">{[candidateDetails(candidate), !candidate.joined && t("candidates.notJoined")].filter(Boolean).join(" · ")}</span>
    </Row>
  );
}

// What each candidate answered to one point of the manifesto, with their note.
export function CandidateAnswers({ candidates }) {
  return (
    <ul>
      {candidates.map((candidate) => (
        <li key={candidate.id} className="flex flex-col gap-3 border-t border-line py-5 last:border-b">
          <div className="flex flex-wrap items-center gap-3">
            <Avatar name={candidate.name} />
            <div className="flex min-w-0 flex-1 basis-40 flex-col">
              <Link href={`/candidates/${candidate.id}`} className="font-semibold break-words text-fg no-underline hover:underline hover:underline-offset-3">{candidate.name}</Link>
              <span className="type-small text-fg-3">{[candidateDetails(candidate), !candidate.joined && t("candidates.notJoined")].filter(Boolean).join(" · ")}</span>
            </div>
            <StanceBadge stance={candidate.answer?.stance} />
          </div>
          {candidate.answer?.note && <p className="break-words whitespace-pre-line text-fg-2">{candidate.answer.note}</p>}
        </li>
      ))}
    </ul>
  );
}

// A candidate's answers to each point of the area's manifesto, numbered as in the manifesto.
export function PromiseList({ demands }) {
  return (
    <ol>
      {demands.map((demand) => (
        <li key={demand.id} className="grid grid-cols-[36px_minmax(0,1fr)] gap-4 border-t border-line py-5 last:border-b sm:gap-5 sm:py-6">
          <Count tone="muted">{demand.position}</Count>
          <div className="flex min-w-0 flex-col items-start gap-3">
            <h3 className="font-display text-[19px] leading-[25px] font-semibold text-pretty">
              <Link href={`/demands/${demand.id}`} className="text-fg no-underline hover:underline hover:decoration-1 hover:underline-offset-3">{demand.title}</Link>
            </h3>
            <StanceBadge stance={demand.answer?.stance} />
            {demand.answer?.note && <p className="break-words whitespace-pre-line text-fg-2">{demand.answer.note}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
