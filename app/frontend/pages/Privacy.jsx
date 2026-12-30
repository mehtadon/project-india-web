import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import Text from "../components/Text";
import { t } from "../lib/i18n";

export default function Privacy() {
  return (
    <PageContainer>
      <PageHeader title={t("privacy.title")} subtitle={t("privacy.intro")} />
      {t("privacy.sections").map((section) => <Section key={section.title} title={section.title}><Text>{section.body}</Text></Section>)}
    </PageContainer>
  );
}
