import { useForm } from "@inertiajs/react";
import Actions from "../../components/Actions";
import Button from "../../components/Button";
import CandidateName from "../../components/CandidateName";
import Checkbox from "../../components/Checkbox";
import EventList from "../../components/EventList";
import Field from "../../components/Field";
import Form from "../../components/Form";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import Pager from "../../components/Pager";
import { PostFooter } from "../../components/Post";
import Section from "../../components/Section";
import ShareButton from "../../components/ShareButton";
import Text from "../../components/Text";
import TextLink from "../../components/TextLink";
import { t } from "../../lib/i18n";

function UpdateForm({ item, manages, progressOptions }) {
  const { data, setData, post, processing, errors, reset } = useForm({ body: "", source_url: "", help_wanted: false, progress: "" });

  return (
    <Form onSubmit={() => post(`/demands/${item.id}/updates`, { preserveScroll: true, onSuccess: () => reset() })} submit={t("updates.post")} processing={processing} className="mt-6">
      <Field as="textarea" label={t("updates.body")} hint={t("updates.bodyHint")} rows={3} maxLength={2000} required value={data.body} error={errors.body} onChange={(e) => setData("body", e.target.value)} />
      <Field label={t("updates.source")} type="url" optional maxLength={500} placeholder="https://" value={data.source_url} error={errors.source_url} onChange={(e) => setData("source_url", e.target.value)} />
      <Checkbox checked={data.help_wanted} onChange={(e) => setData("help_wanted", e.target.checked)}>{t("updates.helpWanted")}</Checkbox>
      {manages && (
        <Field as="select" label={t("updates.progress")} value={data.progress} error={errors.progress} onChange={(e) => setData("progress", e.target.value)}>
          <option value="">{t("updates.sameProgress")}</option>
          {progressOptions.map((option) => <option key={option} value={option}>{t(`progress.${option}`)}</option>)}
        </Field>
      )}
    </Form>
  );
}

export default function ManifestoItem({ place, item, answers, updates, pages, events, progressOptions, canUpdate, manages }) {
  return (
    <PageContainer>
      <PageHeader
        back={{ to: `/places/${place.id}/manifesto`, label: t("manifesto.title", { place: place.fullName }) }}
        title={item.title}
        subtitle={[t(`progress.${item.progress}`), t(`topics.${item.topic}`), t("ideas.supports", { count: item.supportsCount })].join(" · ")}
      />
      <Text written>{item.concern}</Text>
      {item.solution && (
        <Section title={t("ideas.how")}><Text written>{item.solution}</Text></Section>
      )}
      <Actions className="mt-8">
        <ShareButton title={item.title} />
        {item.ideaId && <Button to={`/ideas/${item.ideaId}`} variant="secondary">{t("manifesto.discussion")}</Button>}
      </Actions>

      <Section divided title={t("manifesto.candidatesSay")}>
        {answers.length === 0 && <Text tone="muted">{t("candidates.none")}</Text>}
        <ul className="space-y-5">
          {answers.map((candidate) => (
            <li key={candidate.id}>
              <CandidateName candidate={candidate} />
              <Text tone="strong" className="mt-1">{candidate.answer ? t(`stances.${candidate.answer.stance}`) : t("candidates.noAnswer")}</Text>
              {candidate.answer?.note && <Text written>{candidate.answer.note}</Text>}
            </li>
          ))}
        </ul>
      </Section>

      <Section divided title={t("updates.title")}>
        {updates.length === 0 && <Text tone="muted">{t("updates.none")}</Text>}
        <ul className="space-y-6">
          {updates.map((update) => (
            <li key={update.id}>
              {update.progress && <Text tone="strong" size="small"><strong>{t("updates.changed", { progress: t(`progress.${update.progress}`) })}</strong></Text>}
              {update.helpWanted && <Text tone="strong" size="small"><strong>{t("updates.helpNeeded")}</strong></Text>}
              <Text written>{update.body}</Text>
              {update.sourceUrl && <TextLink href={update.sourceUrl} rel="noopener noreferrer nofollow ugc" small className="break-all">{update.sourceUrl}</TextLink>}
              <PostFooter item={update} type="progress_update" />
            </li>
          ))}
        </ul>
        <Pager pages={pages} path={`/demands/${item.id}`} />
        {canUpdate ? <UpdateForm item={item} manages={manages} progressOptions={progressOptions} /> : <Text tone="muted" size="small" className="mt-6">{t("updates.whoCan", { place: place.name })}</Text>}
      </Section>

      <Section divided title={t("manifesto.events")}>
        {events.length === 0 ? <Text tone="muted">{t("events.noneForItem")}</Text> : <EventList events={events} />}
        {canUpdate && <Actions className="mt-5"><Button to={`/events/new?demand=${item.id}`} variant="secondary">{t("events.organise")}</Button></Actions>}
      </Section>
    </PageContainer>
  );
}
