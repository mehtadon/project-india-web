import ArrowLink from "../../components/ArrowLink";
import Card, { CardLink } from "../../components/Card";
import Heading from "../../components/Heading";
import MarkdownRenderer from "../../components/MarkdownRenderer";
import PageContainer from "../../components/PageContainer";
import Photo from "../../components/Photo";
import Rule from "../../components/Rule";
import ShareButton from "../../components/ShareButton";
import Text from "../../components/Text";
import { formatDate, t } from "../../lib/i18n";

export default function ThoughtShow({ thought }) {
  return (
    <PageContainer as="article" width="text" className="flex flex-col gap-10">
      <header className="flex flex-col gap-5">
        <ArrowLink to="/thoughts" back small className="self-start">{t("thoughts.back")}</ArrowLink>
        <Text size="caption" tone="muted"><time dateTime={thought.date}>{formatDate(thought.date)}</time></Text>
        <Heading level={1} size="display">{thought.title}</Heading>
        {thought.description && <Text size="lead" tone="soft">{thought.description}</Text>}
      </header>
      {thought.image && <Photo src={thought.image} alt="" />}
      <MarkdownRenderer content={thought.content} />
      <nav aria-label={t("thoughts.more")} className="flex flex-col gap-4">
        <Rule className="mb-2" />
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ShareButton title={thought.title} variant="secondary" />
        </div>
        <Card tone="sunk" to="/thoughts" className="flex flex-col gap-2 sm:max-w-[calc(50%-8px)]">
          <Text as="span" size="over" tone="muted">{t("thoughts.title")}</Text>
          <Heading level={2} size="card"><CardLink to="/thoughts">{t("thoughts.back")}</CardLink></Heading>
        </Card>
      </nav>
    </PageContainer>
  );
}
