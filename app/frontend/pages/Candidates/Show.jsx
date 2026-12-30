import { useForm } from "@inertiajs/react";
import ArrowLink from "../../components/ArrowLink";
import Avatar from "../../components/Avatar";
import Button from "../../components/Button";
import { candidateDetails, PromiseList } from "../../components/CandidateName";
import Card from "../../components/Card";
import Crumbs from "../../components/Crumbs";
import Disclosure from "../../components/Disclosure";
import Field from "../../components/Field";
import Form from "../../components/Form";
import Heading from "../../components/Heading";
import Notice from "../../components/Notice";
import PageContainer from "../../components/PageContainer";
import Pager from "../../components/Pager";
import { Comment, CommentList, PostActions, Reply } from "../../components/Post";
import Rule from "../../components/Rule";
import Section from "../../components/Section";
import ShareButton from "../../components/ShareButton";
import Split, { Sticky } from "../../components/Split";
import Stat from "../../components/Stat";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

function AskForm({ candidate }) {
  const { data, setData, post, processing, errors, reset } = useForm({ body: "" });
  return (
    <Form onSubmit={() => post(`/candidates/${candidate.id}/questions`, { preserveScroll: true, onSuccess: () => reset() })} submit={t("questions.post")} processing={processing}>
      <Field as="textarea" name="body" label={t("questions.ask", { name: candidate.name })} rows={4} maxLength={1000} required value={data.body} error={errors.body} onChange={(e) => setData("body", e.target.value)} />
    </Form>
  );
}

function AnswerForm({ question }) {
  const { data, setData, patch, processing, errors } = useForm({ answer: question.answer || "" });
  return (
    <Disclosure label={t(question.answer ? "questions.editAnswer" : "questions.answer")} className="mt-2">
      <Form onSubmit={() => patch(`/questions/${question.id}`, { preserveScroll: true })} submit={t("questions.postAnswer")} processing={processing}>
        <Field as="textarea" name="answer" label={t("questions.yourAnswer")} rows={3} maxLength={2000} required value={data.answer} error={errors.answer} onChange={(e) => setData("answer", e.target.value)} />
      </Form>
    </Disclosure>
  );
}

function Tally({ demands }) {
  const count = (stance) => demands.filter((demand) => demand.answer?.stance === stance).length;
  const unanswered = demands.filter((demand) => !demand.answer).length;
  return (
    <Card className="flex flex-col gap-5">
      <Heading level={2} size="label" tone="soft">{t("candidates.onManifesto")}</Heading>
      <div className="grid grid-cols-3 gap-3">
        {["yes", "partly", "no"].map((stance) => <Stat key={stance} value={count(stance)} label={t(`stancesShort.${stance}`)} />)}
      </div>
      {unanswered > 0 && <Text size="small" tone="muted">{t("candidates.unanswered", { count: unanswered })}</Text>}
    </Card>
  );
}

export default function CandidateShow({ candidate, demands, questions, pages, canAsk }) {
  const place = candidate.place;
  const canAnswer = candidate.mine && ["approved", "elected"].includes(candidate.status);

  return (
    <PageContainer space="none" className="flex flex-col gap-10 pt-8 pb-16 lg:pb-20">
      <header className="flex flex-col gap-6">
        <Crumbs label={t("common.where")} items={[{ to: `/places/${place.id}`, label: place.name }, { to: `/places/${place.id}/candidates`, label: t("tabs.candidates") }]} />
        <div className="flex flex-wrap items-center gap-6">
          <Avatar name={candidate.name} size="xl" />
          <div className="flex min-w-0 flex-1 basis-60 flex-col gap-1">
            <Heading level={1}>{candidate.name}</Heading>
            <Text size="lead" tone="soft">{candidateDetails(candidate)}</Text>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {candidate.mine && candidate.status !== "past" && <Button to={`/candidates/${candidate.id}/edit`} variant="secondary" size="s" icon="pencil">{t("candidates.edit")}</Button>}
          {candidate.status !== "pending" && <ShareButton title={candidate.name} />}
          <PostActions item={candidate} type="candidate" />
        </div>
        {candidate.status === "pending" && <Notice tone="caution" icon="clock">{t("candidates.pending")}</Notice>}
        {!candidate.joined && <Notice>{t("candidates.notJoinedNote")}</Notice>}
      </header>

      <Split>
        <div className="flex min-w-0 flex-col gap-12">
          {candidate.statement && <Text size="lead" written>{candidate.statement}</Text>}

          <Section title={t("candidates.onManifesto")}>
            {demands.length === 0 ? <Text tone="muted">{t("manifesto.none")}</Text> : <PromiseList demands={demands} />}
          </Section>

          <Section id="questions" title={t("questions.title")}>
            {questions.length === 0 ? <Text tone="muted">{t("questions.none")}</Text> : (
              <CommentList>
                {questions.map((question) => (
                  <Comment key={question.id} item={question} type="question">
                    {question.answer && <Reply name={candidate.name} date={question.answeredAt}>{question.answer}</Reply>}
                    {canAnswer && <AnswerForm key={question.answeredAt} question={question} />}
                  </Comment>
                ))}
              </CommentList>
            )}
            <Pager pages={pages} path={`/candidates/${candidate.id}`} />
            {canAsk ? <AskForm candidate={candidate} /> : <Text size="small" tone="muted">{t("questions.whoCan", { place: place.name })}</Text>}
          </Section>
        </div>

        <Sticky as="aside" aria-label={t("candidates.onManifesto")}>
          {demands.length > 0 && <Tally demands={demands} />}
          <Rule />
          <Text size="small" tone="soft">{t("candidates.intro")}</Text>
          <ArrowLink to={`/places/${place.id}/candidates`}>{t("candidates.all")}</ArrowLink>
        </Sticky>
      </Split>
    </PageContainer>
  );
}
