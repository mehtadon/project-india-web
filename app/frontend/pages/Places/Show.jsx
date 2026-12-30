import { usePage } from "@inertiajs/react";
import Actions from "../../components/Actions";
import Button from "../../components/Button";
import IdeaList from "../../components/IdeaList";
import Notice from "../../components/Notice";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import PlaceTabs from "../../components/PlaceTabs";
import ShareButton from "../../components/ShareButton";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

export default function PlaceShow({ place, ideas, pages, residentsCount, manages }) {
  const { currentUser } = usePage().props;
  const livesHere = currentUser?.place.id === place.id;

  return (
    <PageContainer>
      <PageHeader title={place.name} subtitle={`${place.parentName} · ${t("ideas.people", { count: residentsCount })}`} />
      <PlaceTabs place={place} current="ideas" />
      {place.pending && <Notice>{t("ideas.pending")}</Notice>}
      <Actions className="mb-8">
        {livesHere && <Button to="/ideas/new">{t("ideas.share")}</Button>}
        {!currentUser && <Button to="/sign-up">{t("home.join")}</Button>}
        {manages && <Button to={`/places/${place.id}/manage`} variant="secondary">{t("manage.link")}</Button>}
        {!place.pending && <ShareButton title={place.name} />}
      </Actions>
      {ideas.length > 0 && <Text tone="muted" size="small" className="mb-3">{t("ideas.ranked")}</Text>}
      <IdeaList ideas={ideas} pages={pages} path={`/places/${place.id}`} level={2} />
    </PageContainer>
  );
}
