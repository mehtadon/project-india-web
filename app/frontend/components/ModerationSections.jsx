import { router } from "@inertiajs/react";
import Badge from "./Badge";
import Button from "./Button";
import Card from "./Card";
import EmptyState from "./EmptyState";
import Section from "./Section";
import { t } from "../lib/i18n";

const moderate = (post, decision) => router.post("/moderations", { type: post.type, id: post.id, decision }, { preserveScroll: true });

function Reported({ post, Box }) {
  return (
    <Box className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Badge>{t(`postTypes.${post.type}`)}</Badge>
        {post.reports > 0 && <Badge tone="danger" icon="flag">{t("admin.reports", { count: post.reports })}</Badge>}
      </div>
      <blockquote className="max-w-[680px] border-l-2 border-line-strong pl-4 break-words whitespace-pre-line">{post.text}</blockquote>
      {post.author && <p className="type-small text-fg-3">{t("admin.by", { name: post.author })}</p>}
      <div className="flex flex-wrap gap-2">
        <Button variant="secondary" size="s" onClick={() => moderate(post, "hide")}>{t("admin.hide")}</Button>
        <Button variant="quiet" size="s" onClick={() => moderate(post, "restore")}>{t("admin.fine")}</Button>
        <Button variant="quiet" size="s" to={post.path} iconEnd="arrow-right">{t("admin.open")}</Button>
      </div>
    </Box>
  );
}

const CardBox = ({ className, children }) => <Card as="li" className={className}>{children}</Card>;
const RowBox = ({ className, children }) => <li className={`border-t border-line py-5 last:border-b ${className}`}>{children}</li>;

// Reported posts to decide on, and the ones already hidden. `cards` puts each reported post in a box.
export default function ModerationSections({ reported, hidden, cards = false }) {
  return (
    <>
      <Section id="reported" title={t("admin.reported")}>
        {reported.length === 0 ? <EmptyState>{t("admin.noReports")}</EmptyState> : (
          <ul className={cards ? "flex flex-col gap-4" : ""}>
            {reported.map((post) => <Reported key={`${post.type}-${post.id}`} post={post} Box={cards ? CardBox : RowBox} />)}
          </ul>
        )}
      </Section>
      {hidden.length > 0 && (
        <Section id="hidden" title={t("admin.hidden")}>
          <ul>
            {hidden.map((post) => (
              <li key={`${post.type}-${post.id}`} className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-4 last:border-b">
                <div className="flex min-w-0 flex-1 basis-60 flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge>{t(`postTypes.${post.type}`)}</Badge>
                    {post.author && <span className="type-small text-fg-3">{post.author}</span>}
                  </div>
                  <p className="break-words whitespace-pre-line text-fg-2">{post.text}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button variant="secondary" size="s" onClick={() => moderate(post, "restore")}>{t("admin.restore")}</Button>
                  <Button variant="quiet" size="s" to={post.path} iconEnd="arrow-right">{t("admin.open")}</Button>
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </>
  );
}
