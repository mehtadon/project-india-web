import { usePage } from "@inertiajs/react";
import AreaHeader from "../../components/AreaHeader";
import Button from "../../components/Button";
import { CandidateCard } from "../../components/CandidateName";
import Card from "../../components/Card";
import EmptyState from "../../components/EmptyState";
import Heading from "../../components/Heading";
import PageContainer from "../../components/PageContainer";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

export default function CandidatesIndex({ place, candidates, mine }) {
  const { currentUser } = usePage().props;

  return (
    <>
      <AreaHeader place={place} current="candidates" />
      <PageContainer className="flex flex-col gap-10">
        <header className="flex flex-col gap-3">
          <Heading level={2} size="page">{t("candidates.title", { place: place.name })}</Heading>
          <Text size="lead" tone="soft" className="max-w-[36em]">{t("candidates.intro")}</Text>
        </header>
        {candidates.length === 0 ? <EmptyState>{t("candidates.none")}</EmptyState> : (
          <ul aria-label={t("tabs.candidates")} className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {candidates.map((candidate) => <CandidateCard key={candidate.id} candidate={candidate} />)}
          </ul>
        )}
        <Card as="section" tone="sunk" aria-labelledby="standing" className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex max-w-[560px] flex-col gap-2">
            <Heading level={2} size="sub" id="standing">{t("candidates.areYou")}</Heading>
            <Text tone="soft">{t("candidates.areYouBody")}</Text>
          </div>
          {mine ? <Button to={`/candidates/${mine}`} variant="secondary">{t("candidates.yourPage")}</Button>
            : <Button to={currentUser ? `/places/${place.id}/candidates/new` : "/sign-up"} variant="secondary">{t("candidates.apply")}</Button>}
        </Card>
      </PageContainer>
    </>
  );
}
