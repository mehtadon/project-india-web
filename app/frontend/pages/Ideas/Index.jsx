import { usePage } from "@inertiajs/react";
import ArrowLink from "../../components/ArrowLink";
import AreaSearch from "../../components/AreaSearch";
import { InkBar } from "../../components/Brand";
import Button from "../../components/Button";
import Card from "../../components/Card";
import Heading from "../../components/Heading";
import IdeaList from "../../components/IdeaList";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import Section from "../../components/Section";
import Split, { Sticky } from "../../components/Split";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

function YourArea({ place }) {
  return (
    <Card className="flex flex-col gap-4">
      <Text size="over" tone="muted">{t("ideas.yourArea")}</Text>
      <Heading level={2} className="flex items-center gap-3"><InkBar />{place.name}</Heading>
      {place.parentName && <Text size="small" tone="soft">{place.parentName}</Text>}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ArrowLink to={`/places/${place.id}`}>{t("ideas.seeIdeas")}</ArrowLink>
        <Button to="/ideas/new" variant="secondary" size="s" icon="plus">{t("ideas.share")}</Button>
      </div>
    </Card>
  );
}

export default function IdeasIndex({ ideas, pages }) {
  const { currentUser } = usePage().props;

  return (
    <>
      <PageContainer space="none" className="pt-12 pb-2">
        <PageHeader size="display" title={t("ideas.title")} lead={t("ideas.intro")} />
      </PageContainer>
      <PageContainer space="s">
        <Split asideFirst gap="l">
          <Sticky as="aside" aria-label={t("ideas.find")}>
            <AreaSearch />
            {currentUser ? <YourArea place={currentUser.place} /> : <Button to="/sign-up" variant="secondary" icon="plus" className="self-start">{t("ideas.share")}</Button>}
          </Sticky>
          <Section title={t("ideas.latest")}>
            <IdeaList ideas={ideas} pages={pages} path="/ideas" showPlace />
          </Section>
        </Split>
      </PageContainer>
    </>
  );
}
