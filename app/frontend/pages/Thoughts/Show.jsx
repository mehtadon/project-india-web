import Actions from "../../components/Actions";
import MarkdownRenderer from "../../components/MarkdownRenderer";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import Photo from "../../components/Photo";
import ShareButton from "../../components/ShareButton";
import { formatDate, t } from "../../lib/i18n";

export default function ThoughtShow({ thought }) {
  return (
    <PageContainer>
      <PageHeader back={{ to: "/thoughts", label: t("thoughts.back") }} title={thought.title} subtitle={formatDate(thought.date)} />
      {thought.image && <Photo src={thought.image} alt="" />}
      <MarkdownRenderer content={thought.content} />
      <Actions className="mt-8"><ShareButton title={thought.title} /></Actions>
    </PageContainer>
  );
}
