import Button from "../components/Button";
import Count from "../components/Count";
import Heading from "../components/Heading";
import PageContainer from "../components/PageContainer";
import Text from "../components/Text";
import { t } from "../lib/i18n";

export default function NotFound() {
  return (
    <PageContainer width="narrow" space="l" className="flex flex-col items-center gap-4 text-center">
      <Count as="p" size="xl" tone="muted" aria-hidden="true">404</Count>
      <Heading level={1}>{t("notFound.title")}</Heading>
      <Text tone="soft">{t("notFound.body")}</Text>
      <Button to="/" className="mt-3">{t("notFound.home")}</Button>
    </PageContainer>
  );
}
