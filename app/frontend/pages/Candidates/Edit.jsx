import { useForm } from "@inertiajs/react";
import Field, { FieldError, FieldGroup } from "../../components/Field";
import Form from "../../components/Form";
import Notice from "../../components/Notice";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import Section from "../../components/Section";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

export default function EditCandidate({ candidate, demands, stances }) {
  const { data, setData, patch, processing, errors } = useForm({
    statement: candidate.statement || "",
    answers: demands.map((demand) => ({ item_id: demand.id, stance: demand.answer?.stance || "", note: demand.answer?.note || "" })),
  });
  const canAnswer = candidate.status !== "pending";
  const setAnswer = (index, changes) => setData("answers", data.answers.map((answer, i) => (i === index ? { ...answer, ...changes } : answer)));

  return (
    <PageContainer>
      <PageHeader title={t("candidates.editTitle")} subtitle={candidate.place.fullName} />
      <Form onSubmit={() => patch(`/candidates/${candidate.id}`)} submit={t("common.save")} processing={processing}>
        <Field as="textarea" label={t("candidates.statement")} rows={6} maxLength={3000} optional value={data.statement} error={errors.statement} onChange={(e) => setData("statement", e.target.value)} />
        <Section title={t("candidates.answerTitle")}>
          {!canAnswer && <Notice>{t("candidates.answerLater")}</Notice>}
          {canAnswer && demands.length === 0 && <Text tone="muted">{t("manifesto.none")}</Text>}
          {canAnswer && demands.length > 0 && (
            <>
              <Text tone="muted" className="mb-5">{t(candidate.status === "elected" ? "candidates.answerElected" : "candidates.answerIntro")}</Text>
              <ol className="space-y-8">
                {demands.map((demand, i) => {
                  const locked = candidate.status === "elected" && Boolean(demand.answer);
                  return (
                    <li key={demand.id}>
                      <FieldGroup disabled={locked} legend={`${demand.position}. ${demand.title}`}>
                        <Field as="select" label={t("candidates.yourAnswer")} value={data.answers[i].stance} onChange={(e) => setAnswer(i, { stance: e.target.value })}>
                          <option value="">{t("candidates.noAnswer")}</option>
                          {stances.map((stance) => <option key={stance} value={stance}>{t(`stances.${stance}`)}</option>)}
                        </Field>
                        <Field as="textarea" label={t("candidates.note")} hint={t("candidates.noteHint")} rows={3} maxLength={1000} optional value={data.answers[i].note} onChange={(e) => setAnswer(i, { note: e.target.value })} />
                      </FieldGroup>
                    </li>
                  );
                })}
              </ol>
            </>
          )}
        </Section>
        <FieldError>{errors.stance || errors.note}</FieldError>
      </Form>
    </PageContainer>
  );
}
