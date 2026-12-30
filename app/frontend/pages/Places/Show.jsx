import { usePage } from "@inertiajs/react";
import Button from "../../components/Button";
import IdeaList from "../../components/IdeaList";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import ShareButton from "../../components/ShareButton";
import { t } from "../../lib/i18n";

export default function PlaceShow({ place, ideas, pages, residentsCount }) {
  const { currentUser } = usePage().props;
  const livesHere = currentUser?.place.id === place.id;

  return (
    <PageContainer>
      <PageHeader title={place.name} subtitle={`${place.parentName} · ${t("ideas.people", { count: residentsCount })}`} />
      {place.pending && (
        <p className="mb-6 rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">{t("ideas.pending")}</p>
      )}
      <div className="mb-8 flex flex-wrap gap-3">
        {livesHere && <Button to="/ideas/new">{t("ideas.share")}</Button>}
        {!currentUser && <Button to="/sign-up">{t("home.join")}</Button>}
        {!place.pending && <ShareButton title={place.name} />}
      </div>
      {ideas.length > 0 && <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">{t("ideas.ranked")}</p>}
      <IdeaList ideas={ideas} pages={pages} path={`/places/${place.id}`} />
    </PageContainer>
  );
}
