import { useState } from "react";
import { router, useForm } from "@inertiajs/react";
import Actions from "../components/Actions";
import Button from "../components/Button";
import CandidateName from "../components/CandidateName";
import Card from "../components/Card";
import CardSection from "../components/CardSection";
import Checkbox from "../components/Checkbox";
import Disclosure from "../components/Disclosure";
import Field from "../components/Field";
import Form from "../components/Form";
import ModerationSections from "../components/ModerationSections";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import Text from "../components/Text";
import TextButton from "../components/TextButton";
import TextLink from "../components/TextLink";
import { formatDateTime, t } from "../lib/i18n";

const stay = { preserveScroll: true };

function PublishManifesto({ place, choices, maxItems }) {
  const [chosen, setChosen] = useState(() => choices.slice(0, maxItems).map((idea) => idea.id));
  const toggle = (id) => setChosen(chosen.includes(id) ? chosen.filter((other) => other !== id) : [...chosen, id]);
  const allowed = chosen.length >= 1 && chosen.length <= maxItems;

  if (choices.length === 0) return <Section title={t("manage.manifesto")}><Text tone="muted">{t("manage.noChoices")}</Text></Section>;
  return (
    <Section title={t("manage.manifesto")} intro={t("manage.manifestoIntro", { max: maxItems })}>
      <ul className="mb-5">
        {choices.map((idea) => (
          <li key={idea.id}>
            <Checkbox checked={chosen.includes(idea.id)} onChange={() => toggle(idea.id)}>
              {idea.title} <Text as="span" tone="muted" size="small">· {t("ideas.supports", { count: idea.supportsCount })}</Text>
            </Checkbox>
          </li>
        ))}
      </ul>
      <Button disabled={!allowed} onClick={() => window.confirm(t("manage.confirmPublish")) && router.post(`/places/${place.id}/manifesto`, { idea_ids: chosen })}>
        {t("manage.publish", { count: chosen.length })}
      </Button>
    </Section>
  );
}

function ListCandidate({ place }) {
  const { data, setData, post, processing, errors, reset } = useForm({ name: "", party: "" });
  return (
    <Disclosure label={t("manage.listCandidate")}>
      <Form onSubmit={() => post(`/places/${place.id}/listed_candidates`, { ...stay, onSuccess: () => reset() })} submit={t("manage.addCandidate")} processing={processing} width="narrow">
        <Text tone="muted" size="small">{t("manage.listCandidateNote")}</Text>
        <Field label={t("candidates.name")} hint={t("candidates.nameHint")} maxLength={60} required value={data.name} error={errors.name} onChange={(e) => setData("name", e.target.value)} />
        <Field label={t("candidates.party")} hint={t("candidates.partyHint")} maxLength={80} optional value={data.party} error={errors.party} onChange={(e) => setData("party", e.target.value)} />
      </Form>
    </Disclosure>
  );
}

function CandidateActions({ candidate }) {
  const decide = (decision) => router.patch(`/candidates/${candidate.id}/decision`, { decision }, stay);
  const confirmThen = (decision) => window.confirm(t(`manage.confirm.${decision}`, { name: candidate.name })) && decide(decision);

  if (candidate.status === "pending") {
    return <><Button onClick={() => decide("approve")}>{t("admin.approve")}</Button><Button variant="secondary" onClick={() => confirmThen("decline")}>{t("manage.decline")}</Button></>;
  }
  return (
    <>
      {candidate.status !== "elected" && <TextButton onClick={() => confirmThen("elect")}>{t("manage.elect")}</TextButton>}
      {candidate.status !== "past" && <TextButton onClick={() => confirmThen("past")}>{t("manage.past")}</TextButton>}
      {!candidate.joined && <TextButton onClick={() => confirmThen("remove")}>{t("manage.remove")}</TextButton>}
    </>
  );
}

export default function Manage({ place, choices, maxItems, candidates, events, reported, hidden }) {
  const decideEvent = (event, decision) => router.patch(`/events/${event.id}/decision`, { decision }, stay);

  return (
    <PageContainer>
      <PageHeader back={{ to: `/places/${place.id}`, label: t("manage.back") }} title={t("manage.title", { place: place.name })} subtitle={t("manage.intro")} />

      <CardSection title={t("manage.events")} empty={t("manage.noEvents")} items={events}>
        {(event) => (
          <Card key={event.id}>
            <TextLink to={`/events/${event.id}`} strong>{event.title}</TextLink>
            <Text tone="muted" size="small">{[formatDateTime(event.startsAt), event.location, event.organiser].join(" · ")}</Text>
            <Text written>{event.description}</Text>
            <Actions>
              <Button onClick={() => decideEvent(event, "approve")}>{t("admin.approve")}</Button>
              <Button variant="secondary" onClick={() => decideEvent(event, "decline")}>{t("manage.decline")}</Button>
            </Actions>
          </Card>
        )}
      </CardSection>

      <CardSection title={t("tabs.candidates")} empty={t("candidates.none")} items={candidates} footer={<ListCandidate place={place} />}>
        {(candidate) => (
          <Card key={candidate.id}>
            <CandidateName candidate={candidate} />
            {candidate.status === "pending" && <Text tone="muted" size="small">{t("manage.checkCandidate")}</Text>}
            {candidate.statement && <Text written>{candidate.statement}</Text>}
            <Actions><CandidateActions candidate={candidate} /></Actions>
          </Card>
        )}
      </CardSection>

      <PublishManifesto place={place} choices={choices} maxItems={maxItems} />
      <ModerationSections reported={reported} hidden={hidden} />
    </PageContainer>
  );
}
