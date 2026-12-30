import { usePage } from "@inertiajs/react";
import Actions from "../../components/Actions";
import AreaSearch from "../../components/AreaSearch";
import Button from "../../components/Button";
import Card from "../../components/Card";
import IdeaList from "../../components/IdeaList";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import Section from "../../components/Section";
import Text from "../../components/Text";
import TextLink from "../../components/TextLink";
import { t } from "../../lib/i18n";

export default function IdeasIndex({ ideas, pages }) {
  const { currentUser } = usePage().props;

  return (
    <PageContainer>
      <PageHeader title={t("ideas.title")} subtitle={t("ideas.intro")} />
      <div className="space-y-5">
        {currentUser && (
          <Card as="div" quiet>
            <Text tone="muted" size="small">{t("ideas.yourArea")}</Text>
            <TextLink to={`/places/${currentUser.place.id}`} strong>{currentUser.place.fullName}</TextLink>
            <Actions><Button to="/ideas/new">{t("ideas.share")}</Button></Actions>
          </Card>
        )}
        <AreaSearch />
        {!currentUser && <Button to="/sign-up">{t("ideas.share")}</Button>}
      </div>
      <Section title={t("ideas.latest")}><IdeaList ideas={ideas} pages={pages} path="/ideas" showPlace /></Section>
    </PageContainer>
  );
}
