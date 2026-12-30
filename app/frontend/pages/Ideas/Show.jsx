import { useForm, usePage } from "@inertiajs/react";
import { PhaseBadge } from "../../components/Badge";
import Button from "../../components/Button";
import Crumbs from "../../components/Crumbs";
import Field from "../../components/Field";
import Form from "../../components/Form";
import Heading from "../../components/Heading";
import PageContainer from "../../components/PageContainer";
import Pager from "../../components/Pager";
import PhaseStatus from "../../components/PhaseStatus";
import Photo from "../../components/Photo";
import { Byline, Comment, CommentList, PostActions } from "../../components/Post";
import Section from "../../components/Section";
import ShareButton from "../../components/ShareButton";
import { Sticky } from "../../components/Split";
import Story from "../../components/Story";
import Text from "../../components/Text";
import VotePanel from "../../components/VotePanel";
import { t } from "../../lib/i18n";

function CommentForm({ idea }) {
  const { data, setData, post, processing, errors, reset } = useForm({ body: "" });
  return (
    <Form onSubmit={() => post(`/ideas/${idea.id}/comments`, { preserveScroll: true, onSuccess: () => reset() })} submit={t("ideas.comment")} processing={processing} end className="mt-6">
      <Field as="textarea" label={t("ideas.commentLabel")} name="body" rows={4} maxLength={2000} required value={data.body} error={errors.body} onChange={(e) => setData("body", e.target.value)} />
    </Form>
  );
}

export default function IdeaShow({ idea, vote, localVotersCount, photo, steps, peopleWorking, canWork, comments, pages }) {
  const { currentUser } = usePage().props;
  const place = idea.place;

  return (
    <PageContainer as="article" space="none" className="grid grid-cols-1 items-start gap-x-[72px] pt-8 pb-[88px] lg:grid-cols-[minmax(0,1fr)_360px]">
      <header className="flex flex-col gap-4 lg:col-start-1">
        <Crumbs label={t("common.where")} items={[...(place.parentName ? [{ label: place.parentName }] : []), { to: `/places/${place.id}`, label: place.name }]} />
        <div className="flex flex-wrap items-center gap-3">
          <Text as="span" size="small" tone="soft">{t(`topics.${idea.topic}`)}</Text>
          <PhaseBadge phase={idea.phase} />
        </div>
        <Heading level={1}>{idea.title}</Heading>
        <Byline name={idea.author} date={idea.createdAt} />
      </header>

      <Sticky as="aside" aria-label={t("votes.title")} className={`mt-7 gap-3! lg:col-start-2 lg:row-start-2 ${photo ? "lg:row-span-2" : ""}`}>
        <VotePanel idea={idea} vote={vote} localVotersCount={localVotersCount} />
        <div className="flex flex-wrap gap-1">
          <ShareButton title={idea.title} />
          <PostActions item={idea} type="idea" />
        </div>
      </Sticky>

      {photo && <Photo src={photo} alt={t("ideas.photoAlt", { title: idea.title })} className="mt-7 lg:col-start-1 lg:row-start-2" />}

      <div className={`mt-12 flex min-w-0 flex-col gap-12 lg:col-start-1 ${photo ? "lg:row-start-3" : "lg:row-start-2 lg:mt-7"}`}>
        <Section title={t("ideas.fieldConcern")} size="sub">
          <Text written>{idea.concern}</Text>
        </Section>
        <Section title={t("ideas.how")} size="sub">
          <Text written tone={idea.solution ? "body" : "muted"}>{idea.solution || t("ideas.noSolution")}</Text>
        </Section>

        <Section id="story" title={t("story.title")} action={canWork && <Button to={`/ideas/${idea.id}/work`} variant="secondary" size="s" icon="pencil">{t("work.link")}</Button>}>
          <PhaseStatus idea={idea} steps={steps} />
          {peopleWorking.length > 0 && <Text size="small" tone="soft">{t("story.people", { names: peopleWorking.join(", ") })}</Text>}
          <Story idea={idea} steps={steps} />
        </Section>

        <Section
          id="comments"
          title={<>{t("ideas.discussion")} <Text as="span" tone="muted" className="ml-2">{t("ideas.comments", { count: idea.commentsCount })}</Text></>}
        >
          {comments.length === 0 ? <Text tone="muted">{t("ideas.noComments")}</Text> : (
            <CommentList>{comments.map((comment) => <Comment key={comment.id} item={comment} type="comment" />)}</CommentList>
          )}
          <Pager pages={pages} path={`/ideas/${idea.id}`} label={t("ideas.morePages")} />
          {currentUser ? <CommentForm idea={idea} /> : <Button to="/sign-in" variant="secondary" className="mt-2 self-start">{t("ideas.signInToComment")}</Button>}
        </Section>
      </div>
    </PageContainer>
  );
}
