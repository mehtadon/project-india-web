import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import SideIndex from "../components/SideIndex";
import Text from "../components/Text";
import { t } from "../lib/i18n";

export default function Privacy() {
  const sections = t("privacy.sections").map((section, i) => ({ ...section, id: `privacy-${i + 1}` }));

  return (
    <PageContainer className="flex flex-col gap-12">
      <PageHeader size="display" title={t("privacy.title")} lead={t("privacy.intro")} />
      <SideIndex label={t("privacy.onThisPage")} items={sections.map((section) => ({ id: section.id, label: section.title }))}>
        <div className="flex max-w-[720px] flex-col">
          {sections.map((section) => (
            <Section key={section.id} id={section.id} title={section.title} size="sub" divided>
              <Text tone="soft">{section.body}</Text>
            </Section>
          ))}
        </div>
      </SideIndex>
    </PageContainer>
  );
}
