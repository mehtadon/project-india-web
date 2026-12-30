import { router } from "@inertiajs/react";
import Actions from "./Actions";
import Button from "./Button";
import Card from "./Card";
import CardSection from "./CardSection";
import Text from "./Text";
import TextLink from "./TextLink";
import { t } from "../lib/i18n";

const moderate = (post, decision) => router.post("/moderations", { type: post.type, id: post.id, decision }, { preserveScroll: true });

function PostCard({ post, children }) {
  return (
    <Card>
      <Text written>{post.text}</Text>
      <Text tone="muted" size="small">
        {[t(`postTypes.${post.type}`), post.author, post.reports && t("admin.reports", { count: post.reports })].filter(Boolean).join(" · ")}
        {" · "}<TextLink to={post.path}>{t("admin.open")}</TextLink>
      </Text>
      <Actions>{children}</Actions>
    </Card>
  );
}

// Reported posts to decide on, and the ones already hidden.
export default function ModerationSections({ reported, hidden }) {
  return (
    <>
      <CardSection title={t("admin.reported")} empty={t("admin.noReports")} items={reported}>
        {(post) => (
          <PostCard key={`${post.type}-${post.id}`} post={post}>
            <Button onClick={() => moderate(post, "hide")}>{t("admin.hide")}</Button>
            <Button variant="secondary" onClick={() => moderate(post, "restore")}>{t("admin.fine")}</Button>
          </PostCard>
        )}
      </CardSection>
      {hidden.length > 0 && (
        <CardSection title={t("admin.hidden")} items={hidden}>
          {(post) => (
            <PostCard key={`${post.type}-${post.id}`} post={post}>
              <Button variant="secondary" onClick={() => moderate(post, "restore")}>{t("admin.restore")}</Button>
            </PostCard>
          )}
        </CardSection>
      )}
    </>
  );
}
