import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import ThoughtList from "../../components/ThoughtList";
import { t } from "../../lib/i18n";

export default function ThoughtsIndex({ thoughts }) {
  return (
    <PageContainer className="flex flex-col gap-12">
      <PageHeader size="display" title={t("thoughts.title")} lead={t("thoughts.intro")} />
      <ThoughtList thoughts={thoughts} />
    </PageContainer>
  );
}
