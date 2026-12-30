import { usePage } from "@inertiajs/react";
import AreaHeader from "../../components/AreaHeader";
import Button from "../../components/Button";
import Icon from "../../components/Icon";
import IdeaList from "../../components/IdeaList";
import PageContainer from "../../components/PageContainer";
import ShareButton from "../../components/ShareButton";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

export default function PlaceShow({ place, ideas, pages, residentsCount, registration, manages }) {
  const { currentUser } = usePage().props;
  const livesHere = currentUser?.place.id === place.id;
  const action = livesHere ? <Button to="/ideas/new" icon="plus" className="w-full sm:w-auto">{t("ideas.share")}</Button>
    : !currentUser && <Button to="/sign-up" className="w-full sm:w-auto">{t("home.join")}</Button>;

  return (
    <>
      <AreaHeader place={place} current="ideas" residentsCount={residentsCount} registration={registration} manages={manages} />
      <PageContainer space="none" className="flex flex-col gap-6 pt-7 pb-[72px]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          {ideas.length > 0 && <Text size="label" tone="soft" className="flex items-center gap-2"><Icon name="up" size="s" />{t("ideas.ranked")}</Text>}
          <div className="flex w-full flex-wrap items-center gap-2 sm:ml-auto sm:w-auto">
            {!place.pending && <ShareButton title={place.name} />}
            {action}
          </div>
        </div>
        <IdeaList ideas={ideas} pages={pages} path={`/places/${place.id}`} meter headingLevel={2} />
      </PageContainer>
    </>
  );
}
