import Button from "../components/Button";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import { t } from "../lib/i18n";

export default function NotFound() {
  return (
    <PageContainer>
      <PageHeader title={t("notFound.title")} subtitle={t("notFound.body")} />
      <Button to="/">{t("notFound.home")}</Button>
    </PageContainer>
  );
}
