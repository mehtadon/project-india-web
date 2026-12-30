import { useForm } from "@inertiajs/react";
import ArrowLink from "../../components/ArrowLink";
import Badge from "../../components/Badge";
import Card from "../../components/Card";
import { ChipGroup } from "../../components/Choice";
import Count from "../../components/Count";
import Crumbs from "../../components/Crumbs";
import Field, { FieldError } from "../../components/Field";
import Form from "../../components/Form";
import Heading from "../../components/Heading";
import Notice from "../../components/Notice";
import PageContainer from "../../components/PageContainer";
import Section from "../../components/Section";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

function Point({ demand, answer, locked, stances, onChange }) {
  return (
    <Card as="fieldset" disabled={locked} className="flex flex-col gap-5">
      <legend className="sr-only">{t("manifesto.point", { number: demand.position })}</legend>
      <div className="flex items-start gap-3">
        <Count className="w-7 shrink-0" tone="muted">{demand.position}</Count>
        <Heading level={3} size="card" className="min-w-0 flex-1">{demand.title}</Heading>
        {!answer.stance && <Badge tone="dash">{t("candidates.noAnswer")}</Badge>}
      </div>
      <ChipGroup
        legend={t("candidates.yourAnswer")} value={answer.stance} onChange={(stance) => onChange({ stance })}
        options={[...stances.map((stance) => ({ value: stance, label: t(`stances.${stance}`) })), { value: "", label: t("candidates.noAnswer") }]}
      />
      <Field as="textarea" label={t("candidates.note")} hint={t("candidates.noteHint")} rows={3} maxLength={1000} optional value={answer.note} onChange={(e) => onChange({ note: e.target.value })} />
    </Card>
  );
}

export default function EditCandidate({ candidate, demands, stances }) {
  const { data, setData, patch, processing, errors } = useForm({
    statement: candidate.statement || "",
    answers: demands.map((demand) => ({ item_id: demand.id, stance: demand.answer?.stance || "", note: demand.answer?.note || "" })),
  });
  const place = candidate.place;
  const canAnswer = candidate.status !== "pending";
  const setAnswer = (index, changes) => setData("answers", data.answers.map((answer, i) => (i === index ? { ...answer, ...changes } : answer)));

  return (
    <PageContainer width="form" space="none" className="flex flex-col gap-12 pt-8 pb-16 lg:pb-20">
      <header className="flex flex-col gap-4">
        <Crumbs label={t("common.where")} items={[{ to: `/places/${place.id}`, label: place.name }, { to: `/places/${place.id}/candidates`, label: t("tabs.candidates") }]} />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Heading level={1}>{t("candidates.editTitle")}</Heading>
          <ArrowLink to={`/candidates/${candidate.id}`}>{t("candidates.yourPage")}</ArrowLink>
        </div>
      </header>
      <Form onSubmit={() => patch(`/candidates/${candidate.id}`)} submit={t("common.save")} processing={processing} errors={errors} size="l" cancel={`/candidates/${candidate.id}`} spaced>
        <Field as="textarea" name="statement" label={t("candidates.statement")} rows={7} maxLength={3000} optional value={data.statement} error={errors.statement} onChange={(e) => setData("statement", e.target.value)} />
        <Section title={t("candidates.answerTitle")} intro={canAnswer && demands.length > 0 ? t(candidate.status === "elected" ? "candidates.answerElected" : "candidates.answerIntro") : undefined} divided>
          {!canAnswer && <Notice tone="caution" icon="clock">{t("candidates.answerLater")}</Notice>}
          {canAnswer && demands.length === 0 && <Text tone="muted">{t("manifesto.none")}</Text>}
          {canAnswer && demands.map((demand, i) => (
            <Point
              key={demand.id} demand={demand} answer={data.answers[i]} stances={stances}
              locked={candidate.status === "elected" && Boolean(demand.answer)} onChange={(changes) => setAnswer(i, changes)}
            />
          ))}
        </Section>
        <FieldError>{errors.stance || errors.note}</FieldError>
      </Form>
    </PageContainer>
  );
}
