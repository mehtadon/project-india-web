import { useForm } from "@inertiajs/react";
import Actions from "../../components/Actions";
import Button from "../../components/Button";
import { candidateDetails } from "../../components/CandidateName";
import Disclosure from "../../components/Disclosure";
import Field from "../../components/Field";
import Form from "../../components/Form";
import Notice from "../../components/Notice";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import Pager from "../../components/Pager";
import { PostActions, PostFooter } from "../../components/Post";
import Reply from "../../components/Reply";
import Section from "../../components/Section";
import ShareButton from "../../components/ShareButton";
import Text from "../../components/Text";
import TextLink from "../../components/TextLink";
import { formatDate, t } from "../../lib/i18n";

function AskForm({ candidate }) {
  const { data, setData, post, processing, errors, reset } = useForm({ body: "" });
  return (
    <Form onSubmit={() => post(`/candidates/${candidate.id}/questions`, { preserveScroll: true, onSuccess: () => reset() })} submit={t("questions.post")} processing={processing} className="mt-6">
      <Field as="textarea" label={t("questions.ask", { name: candidate.name })} rows={3} maxLength={1000} required value={data.body} error={errors.body} onChange={(e) => setData("body", e.target.value)} />
    </Form>
  );
}

function AnswerForm({ question }) {
  const { data, setData, patch, processing, errors } = useForm({ answer: question.answer || "" });
  return (
    <Disclosure label={t(question.answer ? "questions.editAnswer" : "questions.answer")}>
      <Form onSubmit={() => patch(`/questions/${question.id}`, { preserveScroll: true })} submit={t("questions.postAnswer")} processing={processing}>
        <Field as="textarea" label={t("questions.yourAnswer")} rows={3} maxLength={2000} required value={data.answer} error={errors.answer} onChange={(e) => setData("answer", e.target.value)} />
      </Form>
    </Disclosure>
  );
}

function Question({ question, candidate }) {
  const canAnswer = candidate.mine && ["approved", "elected"].includes(candidate.status);
  return (
    <li>
      <Text written>{question.body}</Text>
      <PostFooter item={question} type="question" />
      {question.answer && (
        <Reply>
          <Text written>{question.answer}</Text>
          <Text tone="muted" size="small">{t("ideas.by", { name: candidate.name, date: formatDate(question.answeredAt) })}</Text>
        </Reply>
      )}
      {canAnswer && <AnswerForm key={question.answeredAt} question={question} />}
    </li>
  );
}

export default function CandidateShow({ candidate, demands, questions, pages, canAsk }) {
  return (
    <PageContainer>
      <PageHeader
        back={{ to: `/places/${candidate.place.id}/candidates`, label: t("candidates.title", { place: candidate.place.fullName }) }}
        title={candidate.name} subtitle={candidateDetails(candidate)}
      >
        <PostActions item={candidate} type="candidate" />
      </PageHeader>
      {candidate.status === "pending" && <Notice>{t("candidates.pending")}</Notice>}
      {!candidate.joined && <Notice>{t("candidates.notJoinedNote")}</Notice>}
      {candidate.statement && <Text written>{candidate.statement}</Text>}
      <Actions className="mt-6">
        {candidate.mine && candidate.status !== "past" && <Button to={`/candidates/${candidate.id}/edit`}>{t("candidates.edit")}</Button>}
        {candidate.status !== "pending" && <ShareButton title={candidate.name} />}
      </Actions>

      <Section divided title={t("candidates.onManifesto")}>
        {demands.length === 0 && <Text tone="muted">{t("manifesto.none")}</Text>}
        <ol className="space-y-5">
          {demands.map((demand) => (
            <li key={demand.id}>
              <TextLink to={`/demands/${demand.id}`} strong>{demand.position}. {demand.title}</TextLink>
              <Text tone="strong">{demand.answer ? t(`stances.${demand.answer.stance}`) : t("candidates.noAnswer")}</Text>
              {demand.answer?.note && <Text written>{demand.answer.note}</Text>}
              <Text tone="muted" size="small">{t(`progress.${demand.progress}`)}</Text>
            </li>
          ))}
        </ol>
      </Section>

      <Section divided title={t("questions.title")}>
        {questions.length === 0 && <Text tone="muted">{t("questions.none")}</Text>}
        <ul className="space-y-6">{questions.map((question) => <Question key={question.id} question={question} candidate={candidate} />)}</ul>
        <Pager pages={pages} path={`/candidates/${candidate.id}`} />
        {canAsk ? <AskForm candidate={candidate} /> : <Text tone="muted" size="small" className="mt-6">{t("questions.whoCan", { place: candidate.place.name })}</Text>}
      </Section>
    </PageContainer>
  );
}
