import Card from "./Card";
import Pager from "./Pager";
import Text from "./Text";
import { t } from "../lib/i18n";

// `path` is the page the list is on, used by the previous and next buttons. Use `level={2}` when the list isn't in a `Section`.
export default function IdeaList({ ideas, pages, path, showPlace = false, level = 3 }) {
  if (ideas.length === 0) return <Text tone="muted">{t("ideas.none")}</Text>;

  return (
    <>
      <ul className="space-y-3">
        {ideas.map((idea) => (
          <Card key={idea.id} to={`/ideas/${idea.id}`} title={idea.title} level={level}>
            {showPlace && <Text size="small">{idea.place.fullName}</Text>}
            <Text tone="muted" size="small">
              {[t(`topics.${idea.topic}`), t("ideas.supports", { count: idea.supportsCount }), t("ideas.comments", { count: idea.commentsCount })].join(" · ")}
            </Text>
          </Card>
        ))}
      </ul>
      <Pager pages={pages} path={path} />
    </>
  );
}
