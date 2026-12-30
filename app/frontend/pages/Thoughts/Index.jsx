import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import ThoughtList from "../../components/ThoughtList";
import { t } from "../../lib/i18n";

export default function ThoughtsIndex({ thoughts }) {
  return (
    <PageContainer>
      <PageHeader title={t("thoughts.title")} subtitle={t("thoughts.intro")} />
      <ThoughtList thoughts={thoughts} />
    </PageContainer>
  );
}
