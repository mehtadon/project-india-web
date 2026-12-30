import { useForm } from "@inertiajs/react";
import ArrowLink from "../../components/ArrowLink";
import Badge, { ProgressBadge } from "../../components/Badge";
import Button from "../../components/Button";
import { CandidateAnswers } from "../../components/CandidateName";
import Card from "../../components/Card";
import { Checkbox } from "../../components/Choice";
import Crumbs from "../../components/Crumbs";
import EmptyState from "../../components/EmptyState";
import { EventLink } from "../../components/EventList";
import Field from "../../components/Field";
import Form from "../../components/Form";
import Heading from "../../components/Heading";
import { answersText } from "../../components/ManifestoList";
import PageContainer from "../../components/PageContainer";
import Pager from "../../components/Pager";
import { Comment, CommentList } from "../../components/Post";
import Rule from "../../components/Rule";
import Section from "../../components/Section";
import ShareButton from "../../components/ShareButton";
import Split, { Sticky } from "../../components/Split";
import Text from "../../components/Text";
import TextLink from "../../components/TextLink";
import { t } from "../../lib/i18n";

function UpdateForm({ item, manages, progressOptions }) {
  const { data, setData, post, processing, errors, reset } = useForm({ body: "", source_url: "", help_wanted: false, progress: "" });

  return (
    <Card as="section" aria-label={t("updates.post")}>
      <Form onSubmit={() => post(`/demands/${item.id}/updates`, { preserveScroll: true, onSuccess: () => reset() })} submit={t("updates.post")} processing={processing} errors={errors}>
        <Field as="textarea" name="body" label={t("updates.body")} hint={t("updates.bodyHint")} rows={4} maxLength={2000} required value={data.body} error={errors.body} onChange={(e) => setData("body", e.target.value)} />
        <Field name="source_url" label={t("updates.source")} type="url" optional maxLength={500} placeholder="https://" value={data.source_url} error={errors.source_url} onChange={(e) => setData("source_url", e.target.value)} />
        <Checkbox checked={data.help_wanted} onChange={(e) => setData("help_wanted", e.target.checked)}>{t("updates.helpWanted")}</Checkbox>
        {manages && (
          <Field as="select" name="progress" label={t("updates.progress")} value={data.progress} error={errors.progress} onChange={(e) => setData("progress", e.target.value)}>
            <option value="">{t("updates.sameProgress")}</option>
            {progressOptions.map((option) => <option key={option} value={option}>{t(`progress.${option}`)}</option>)}
          </Field>
        )}
      </Form>
    </Card>
  );
}

function Update({ update }) {
  const badges = (update.progress || update.helpWanted || update.sourceUrl) && (
    <>
      {update.progress && <ProgressBadge progress={update.progress}>{t("updates.changed", { progress: t(`progress.${update.progress}`) })}</ProgressBadge>}
      {update.helpWanted && <Badge tone="ink" icon="users">{t("updates.helpNeeded")}</Badge>}
      {update.sourceUrl && <TextLink href={update.sourceUrl} rel="noopener noreferrer nofollow ugc" small>{t("updates.sourceLink")}</TextLink>}
    </>
  );
  return <Comment item={update} type="progress_update" badges={badges} />;
}

export default function ManifestoItem({ place, item, answers, updates, pages, events, progressOptions, canUpdate, manages }) {
  const count = (stance) => answers.filter((candidate) => candidate.answer?.stance === stance).length;
  const tally = { yes: count("yes"), partly: count("partly"), no: count("no") };

  return (
    <PageContainer space="none" className="flex flex-col gap-10 pt-8 pb-16 lg:pb-20">
      <header className="flex flex-col gap-4">
        <Crumbs label={t("common.where")} items={[{ to: `/places/${place.id}`, label: place.name }, { to: `/places/${place.id}/manifesto`, label: t("tabs.manifesto") }]} />
        <Text size="over" tone="ink">{t("manifesto.point", { number: item.position })}</Text>
        <Heading level={1} className="max-w-[820px]">{item.title}</Heading>
        <div className="flex flex-wrap items-center gap-3">
          <ProgressBadge progress={item.progress} size="l" />
          <Text as="span" size="small" tone="muted">{answersText(tally)}</Text>
        </div>
      </header>

      <Split>
        <div className="flex min-w-0 flex-col gap-12">
          <Section title={t("ideas.fieldConcern")} size="sub">
            <Text written>{item.concern}</Text>
            {item.solution && (
              <>
                <Heading level={3} className="mt-3">{t("ideas.how")}</Heading>
                <Text written>{item.solution}</Text>
              </>
            )}
          </Section>

          <Section title={t("manifesto.candidatesSay")}>
            {answers.length === 0 ? <Text tone="muted">{t("candidates.none")}</Text> : <CandidateAnswers candidates={answers} />}
          </Section>

          <Section title={t("updates.title")}>
            {updates.length === 0 ? <Text tone="muted">{t("updates.none")}</Text> : (
              <CommentList>{updates.map((update) => <Update key={update.id} update={update} />)}</CommentList>
            )}
            <Pager pages={pages} path={`/demands/${item.id}`} />
            {canUpdate ? <UpdateForm item={item} manages={manages} progressOptions={progressOptions} /> : <Text size="small" tone="muted">{t("updates.whoCan", { place: place.name })}</Text>}
          </Section>
        </div>

        <Sticky as="aside" aria-label={t("manifesto.events")}>
          <Section title={t("manifesto.events")} size="sub">
            {events.length === 0 ? <EmptyState>{t("events.noneForItem")}</EmptyState> : events.map((event) => <EventLink key={event.id} event={event} />)}
            {canUpdate && <Button to={`/events/new?demand=${item.id}`} variant="secondary" size="s" icon="plus" className="self-start">{t("events.organise")}</Button>}
          </Section>
          <Rule />
          <div className="flex flex-wrap items-center justify-between gap-3">
            {item.ideaId && <ArrowLink to={`/ideas/${item.ideaId}`}>{t("manifesto.discussion")}</ArrowLink>}
            <ShareButton title={item.title} />
          </div>
        </Sticky>
      </Split>
    </PageContainer>
  );
}
