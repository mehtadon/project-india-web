import { useState } from "react";
import { router, useForm } from "@inertiajs/react";
import ArrowLink from "../components/ArrowLink";
import Avatar from "../components/Avatar";
import Badge, { PhaseBadge } from "../components/Badge";
import Button from "../components/Button";
import { CandidateRow } from "../components/CandidateName";
import Card, { CardLink } from "../components/Card";
import { CheckboxList } from "../components/Choice";
import { useConfirm } from "../components/Confirm";
import EmptyState from "../components/EmptyState";
import { DateBlock, volunteersText } from "../components/EventList";
import Field from "../components/Field";
import Form from "../components/Form";
import Heading from "../components/Heading";
import { IdeaLink } from "../components/IdeaList";
import List, { Row } from "../components/List";
import ModerationSections from "../components/ModerationSections";
import Notice from "../components/Notice";
import PageContainer from "../components/PageContainer";
import Section from "../components/Section";
import SideIndex from "../components/SideIndex";
import Text from "../components/Text";
import { eventTime, t } from "../lib/i18n";

const stay = { preserveScroll: true };

function Ideas({ ideas }) {
  return (
    <Section id="ideas" title={t("manage.ideas")}>
      {ideas.length === 0 ? <EmptyState>{t("manage.noIdeas")}</EmptyState> : (
        <List>
          {ideas.map((idea) => (
            <Row key={idea.id} end={<Button to={`/ideas/${idea.id}/work`} variant="secondary" size="s" icon="pencil">{t("work.link")}</Button>}>
              <IdeaLink idea={idea} small />
              <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
                <PhaseBadge phase={idea.phase} />
                <Text as="span" size="small" tone="muted">{t("votes.for", { count: idea.supportsCount })}</Text>
              </div>
            </Row>
          ))}
        </List>
      )}
    </Section>
  );
}

function PendingCandidate({ candidate, decide }) {
  return (
    <Card as="article" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar name={candidate.name} size="l" />
          <div className="flex min-w-0 flex-col gap-1">
            <Heading level={3}><CardLink to={`/candidates/${candidate.id}`}>{candidate.name}</CardLink></Heading>
            <Text size="small" tone="soft">{candidate.party || t("candidates.independent")}</Text>
          </div>
        </div>
        <Badge tone="caution" icon="clock">{t("candidates.status.pending")}</Badge>
      </div>
      {candidate.statement && <Text size="small" tone="soft" written>{candidate.statement}</Text>}
      <Notice tone="caution">{t("manage.checkCandidate")}</Notice>
      <div className="relative z-10 flex flex-wrap gap-2">
        <Button size="s" icon="check" onClick={() => decide(candidate, "approve")}>{t("admin.approve")}</Button>
        <Button variant="dangerQuiet" size="s" onClick={() => decide(candidate, "decline")}>{t("manage.decline")}</Button>
      </div>
    </Card>
  );
}

function ListCandidate({ place }) {
  const { data, setData, post, processing, errors, reset } = useForm({ name: "", party: "" });
  return (
    <Card tone="sunk">
      <Form onSubmit={() => post(`/places/${place.id}/listed_candidates`, { ...stay, onSuccess: () => reset() })} submit={t("manage.addCandidate")} processing={processing} errors={errors} variant="secondary">
        <div className="flex flex-col gap-1">
          <Heading level={3} size="card">{t("manage.listCandidate")}</Heading>
          <Text size="small" tone="soft">{t("manage.listCandidateNote")}</Text>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field name="name" label={t("candidates.name")} hint={t("candidates.nameHint")} maxLength={60} required value={data.name} error={errors.name} onChange={(e) => setData("name", e.target.value)} />
          <Field name="party" label={t("candidates.party")} hint={t("candidates.partyHint")} maxLength={80} optional value={data.party} error={errors.party} onChange={(e) => setData("party", e.target.value)} />
        </div>
      </Form>
    </Card>
  );
}

function Candidates({ place, candidates }) {
  const [ask, dialog] = useConfirm();
  const decide = async (candidate, decision) => {
    if (decision !== "approve" && !(await ask({ question: t(`manage.confirm.${decision}`, { name: candidate.name }), confirm: t(`manage.${decision}`), tone: ["decline", "remove"].includes(decision) ? "danger" : "primary" }))) return;
    router.patch(`/candidates/${candidate.id}/decision`, { decision }, stay);
  };
  const pending = candidates.filter((candidate) => candidate.status === "pending");
  const others = candidates.filter((candidate) => candidate.status !== "pending");

  return (
    <Section id="candidates" title={t("tabs.candidates")}>
      {candidates.length === 0 && <EmptyState>{t("candidates.none")}</EmptyState>}
      {pending.map((candidate) => <PendingCandidate key={candidate.id} candidate={candidate} decide={decide} />)}
      {others.length > 0 && (
        <List>
          {others.map((candidate) => (
            <CandidateRow key={candidate.id} candidate={candidate} size="default">
              {candidate.status !== "elected" && <Button variant="quiet" size="s" onClick={() => decide(candidate, "elect")}>{t("manage.elect")}</Button>}
              {candidate.status !== "past" && <Button variant="quiet" size="s" onClick={() => decide(candidate, "past")}>{t("manage.past")}</Button>}
              {!candidate.joined && <Button variant="dangerQuiet" size="s" onClick={() => decide(candidate, "remove")}>{t("manage.remove")}</Button>}
            </CandidateRow>
          ))}
        </List>
      )}
      <ListCandidate place={place} />
      {dialog}
    </Section>
  );
}

function Events({ events }) {
  const decide = (event, decision) => router.patch(`/events/${event.id}/decision`, { decision }, stay);
  return (
    <Section id="events" title={t("manage.events")}>
      {events.length === 0 ? <EmptyState>{t("manage.noEvents")}</EmptyState> : events.map((event) => (
        <Card as="article" key={event.id} className="flex flex-col gap-5">
          <div className="flex items-start gap-4">
            <DateBlock date={event.startsAt} />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <Heading level={3} size="card"><CardLink to={`/events/${event.id}`}>{event.title}</CardLink></Heading>
              <Text size="small" tone="soft">{eventTime(event.startsAt, event.endsAt)} · {event.location}</Text>
              <Text size="small" tone="muted">{t("events.organisedBy", { name: event.organiser })} · {volunteersText(event)}</Text>
            </div>
            <Badge tone="caution" className="max-sm:hidden">{t("candidates.status.pending")}</Badge>
          </div>
          {event.description && <Text size="small" tone="soft" written>{event.description}</Text>}
          <div className="relative z-10 flex flex-wrap gap-2">
            <Button size="s" icon="check" onClick={() => decide(event, "approve")}>{t("admin.approve")}</Button>
            <Button variant="dangerQuiet" size="s" onClick={() => decide(event, "decline")}>{t("manage.decline")}</Button>
          </div>
        </Card>
      ))}
    </Section>
  );
}

function PublishManifesto({ place, choices, maxItems }) {
  const [chosen, setChosen] = useState(() => choices.slice(0, maxItems).map((idea) => idea.id));
  const [ask, dialog] = useConfirm();
  const allowed = chosen.length >= 1 && chosen.length <= maxItems;
  const publish = async () => (await ask({ question: t("manage.confirmPublish"), confirm: t("manage.publish", { count: chosen.length }), tone: "primary" }))
    && router.post(`/places/${place.id}/manifesto`, { idea_ids: chosen });

  return (
    <Section id="publish" title={t("manage.manifesto")} intro={choices.length > 0 && t("manage.manifestoIntro", { max: maxItems })}>
      {choices.length === 0 ? <EmptyState>{t("manage.noChoices")}</EmptyState> : (
        <>
          <CheckboxList
            legend={t("manage.points")} value={chosen} onChange={setChosen}
            options={choices.map((idea) => ({ value: idea.id, label: idea.title, detail: t("manage.votes", { for: idea.supportsCount, against: idea.opposesCount }) }))}
          />
          <Button size="l" disabled={!allowed} onClick={publish} className="self-start">{t("manage.publish", { count: chosen.length })}</Button>
        </>
      )}
      {dialog}
    </Section>
  );
}

export default function Manage({ place, ideas, choices, maxItems, candidates, events, reported, hidden }) {
  const parts = [
    { id: "ideas", label: t("manage.ideas") },
    { id: "candidates", label: t("tabs.candidates"), count: candidates.filter((candidate) => candidate.status === "pending").length },
    { id: "events", label: t("manage.events"), count: events.length },
    { id: "reported", label: t("admin.reported"), count: reported.length },
    ...(hidden.length > 0 ? [{ id: "hidden", label: t("admin.hidden") }] : []),
    { id: "publish", label: t("manage.manifesto") },
  ];

  return (
    <>
      <PageContainer space="s" className="flex flex-col gap-3">
        <ArrowLink to={`/places/${place.id}`} back muted className="self-start">{t("manage.back")}</ArrowLink>
        <Heading level={1} className="mt-2 max-w-[720px]">{t("manage.title", { place: place.name })}</Heading>
        <Text size="lead" tone="soft" className="max-w-[720px]">{t("manage.intro")}</Text>
      </PageContainer>
      <PageContainer space="none" className="pb-20">
        <SideIndex label={t("privacy.onThisPage")} items={parts}>
          <div className="flex flex-col gap-16">
            <Ideas ideas={ideas} />
            <Candidates place={place} candidates={candidates} />
            <Events events={events} />
            <ModerationSections reported={reported} hidden={hidden} cards />
            <PublishManifesto place={place} choices={choices} maxItems={maxItems} />
          </div>
        </SideIndex>
      </PageContainer>
    </>
  );
}
