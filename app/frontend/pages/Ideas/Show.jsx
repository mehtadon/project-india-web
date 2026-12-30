import { Link, router, useForm, usePage } from "@inertiajs/react";
import Button from "../../components/Button";
import Field from "../../components/Field";
import PageContainer from "../../components/PageContainer";
import ShareButton from "../../components/ShareButton";
import TextButton from "../../components/TextButton";
import { formatDate, t } from "../../lib/i18n";

const bodyClass = "leading-relaxed break-words whitespace-pre-line text-gray-700 dark:text-gray-300";

function Byline({ item }) {
  return <span className="text-sm text-gray-500 dark:text-gray-400">{t("ideas.by", { name: item.author, date: formatDate(item.createdAt) })}</span>;
}

// Your own posts can be deleted, other people's can be reported.
function PostActions({ item, type }) {
  const { currentUser } = usePage().props;
  if (!currentUser) return null;

  if (item.mine) {
    const url = type === "idea" ? `/ideas/${item.id}` : `/comments/${item.id}`;
    return <TextButton onClick={() => window.confirm(t("ideas.confirmDelete")) && router.delete(url, { preserveScroll: true })}>{t("common.delete")}</TextButton>;
  }
  return (
    <TextButton onClick={() => window.confirm(t("ideas.confirmReport")) && router.post("/reports", { type, id: item.id }, { preserveScroll: true })}>
      {t("common.report")}
    </TextButton>
  );
}

function SupportButton({ idea, supported }) {
  const { currentUser } = usePage().props;
  if (currentUser && currentUser.place.id !== idea.place.id) {
    return <p className="text-sm text-gray-600 dark:text-gray-400">{t("ideas.otherArea", { place: idea.place.name })}</p>;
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
    <form onSubmit={(e) => { e.preventDefault(); post(`/ideas/${idea.id}/comments`, { preserveScroll: true, onSuccess: () => reset() }); }} className="mt-6 space-y-3">
      <Field as="textarea" label={t("ideas.commentLabel")} rows={3} maxLength={2000} required value={data.body} error={errors.body} onChange={(e) => setData("body", e.target.value)} />
      <Button type="submit" disabled={processing}>{t("ideas.comment")}</Button>
    </form>
  );
}

export default function IdeaShow({ idea, comments, pages, supported }) {
  const { currentUser } = usePage().props;

  return (
    <PageContainer>
      <Link href={`/places/${idea.place.id}`} className="text-sm text-gray-600 underline dark:text-gray-400">{idea.place.fullName}</Link>
      <h1 className="mt-3 mb-2 text-3xl font-bold tracking-tight break-words text-gray-900 dark:text-gray-100">{idea.title}</h1>
      <p className="mb-6 flex flex-wrap items-center gap-x-4">
        <Byline item={idea} />
        <span className="text-sm text-gray-500 dark:text-gray-400">{t(`topics.${idea.topic}`)}</span>
        <PostActions item={idea} type="idea" />
      </p>
      <p className={bodyClass}>{idea.concern}</p>
      <h2 className="mt-8 mb-2 text-xl font-semibold text-gray-900 dark:text-gray-100">{t("ideas.how")}</h2>
      <p className={bodyClass}>{idea.solution || t("ideas.noSolution")}</p>

      <div className="my-8 flex flex-wrap items-center gap-3">
        <SupportButton idea={idea} supported={supported} />
        <ShareButton title={idea.title} />
        <span className="text-gray-700 dark:text-gray-300">{t("ideas.supports", { count: idea.supportsCount })}</span>
      </div>

      <section className="border-t border-gray-200 pt-6 dark:border-gray-800">
        <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-gray-100">{t("ideas.discussion")}</h2>
        {comments.length === 0 && <p className="text-gray-600 dark:text-gray-400">{t("ideas.noComments")}</p>}
        <ul className="space-y-5">
          {comments.map((comment) => (
            <li key={comment.id}>
              <p className={bodyClass}>{comment.body}</p>
              <p className="flex flex-wrap items-center gap-x-4"><Byline item={comment} /><PostActions item={comment} type="comment" /></p>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex gap-3">
          {pages.page > 1 && <Button to={`/ideas/${idea.id}?page=${pages.page - 1}`} variant="secondary">{t("common.previous")}</Button>}
          {pages.next && <Button to={`/ideas/${idea.id}?page=${pages.next}`} variant="secondary">{t("common.next")}</Button>}
        </div>
        {currentUser ? <CommentForm idea={idea} /> : <div className="mt-6"><Button to="/sign-in" variant="secondary">{t("ideas.signInToComment")}</Button></div>}
      </section>
    </PageContainer>
  );
}
