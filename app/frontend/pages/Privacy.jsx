import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import { t } from "../lib/i18n";

export default function Privacy() {
  return (
    <PageContainer>
      <PageHeader title={t("privacy.title")} subtitle={t("privacy.intro")} />
      {t("privacy.sections").map((section) => (
        <section key={section.title} className="mb-6">
          <h2 className="mb-1 text-lg font-semibold text-gray-900 dark:text-gray-100">{section.title}</h2>
          <p className="leading-relaxed text-gray-700 dark:text-gray-300">{section.body}</p>
        </section>
      ))}
    </PageContainer>
  );
}
