import { router, useForm, usePage } from "@inertiajs/react";
import Actions from "../../components/Actions";
import Button from "../../components/Button";
import Field from "../../components/Field";
import Form from "../../components/Form";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import Pager from "../../components/Pager";
import { PostFooter } from "../../components/Post";
import Section from "../../components/Section";
import ShareButton from "../../components/ShareButton";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

function SupportButton({ idea, supported }) {
  const { currentUser } = usePage().props;
  if (currentUser && currentUser.place.id !== idea.place.id) {
    return <Text tone="muted" size="small">{t("ideas.otherArea", { place: idea.place.name })}</Text>;
  }

  const url = `/ideas/${idea.id}/support`;
  const toggle = () => (supported ? router.delete(url, { preserveScroll: true }) : router.post(url, {}, { preserveScroll: true }));
  return (
    <Button onClick={toggle} aria-pressed={supported} variant={supported ? "secondary" : "primary"}>
      {supported ? t("ideas.supported") : t("ideas.support")}
    </Button>
  );
}

function CommentForm({ idea }) {
  const { data, setData, post, processing, errors, reset } = useForm({ body: "" });
  return (
    <Form onSubmit={() => post(`/ideas/${idea.id}/comments`, { preserveScroll: true, onSuccess: () => reset() })} submit={t("ideas.comment")} processing={processing} className="mt-6">
      <Field as="textarea" label={t("ideas.commentLabel")} rows={3} maxLength={2000} required value={data.body} error={errors.body} onChange={(e) => setData("body", e.target.value)} />
    </Form>
  );
}

export default function IdeaShow({ idea, comments, pages, supported }) {
  const { currentUser } = usePage().props;

  return (
    <PageContainer>
      <PageHeader back={{ to: `/places/${idea.place.id}`, label: idea.place.fullName }} title={idea.title}>
        <PostFooter item={idea} type="idea"><span>{t(`topics.${idea.topic}`)}</span></PostFooter>
      </PageHeader>
      <Text written>{idea.concern}</Text>
      <Section title={t("ideas.how")}><Text written>{idea.solution || t("ideas.noSolution")}</Text></Section>

      <Actions className="mt-8">
        <SupportButton idea={idea} supported={supported} />
        <ShareButton title={idea.title} />
        <Text as="span">{t("ideas.supports", { count: idea.supportsCount })}</Text>
      </Actions>

      <Section divided title={t("ideas.discussion")}>
        {comments.length === 0 && <Text tone="muted">{t("ideas.noComments")}</Text>}
        <ul className="space-y-5">
          {comments.map((comment) => (
            <li key={comment.id}>
              <Text written>{comment.body}</Text>
              <PostFooter item={comment} type="comment" />
            </li>
          ))}
        </ul>
        <Pager pages={pages} path={`/ideas/${idea.id}`} />
        {currentUser ? <CommentForm idea={idea} /> : <Actions className="mt-6"><Button to="/sign-in" variant="secondary">{t("ideas.signInToComment")}</Button></Actions>}
      </Section>
    </PageContainer>
  );
}
