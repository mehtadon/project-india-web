import { usePage } from "@inertiajs/react";
import Button from "../../components/Button";
import CandidateName from "../../components/CandidateName";
import Card from "../../components/Card";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import PlaceTabs from "../../components/PlaceTabs";
import Section from "../../components/Section";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

export default function CandidatesIndex({ place, candidates, mine }) {
  const { currentUser } = usePage().props;

  return (
    <PageContainer>
      <PageHeader title={t("candidates.title", { place: place.name })} subtitle={place.parentName} />
      <PlaceTabs place={place} current="candidates" />
      <Text className="mb-6">{t("candidates.intro")}</Text>
      {candidates.length === 0 && <Text tone="muted">{t("candidates.none")}</Text>}
      <ul className="space-y-3">
        {candidates.map((candidate) => (
          <Card key={candidate.id}>
            <CandidateName candidate={candidate} />
            {!candidate.joined && <Text tone="muted" size="small">{t("candidates.notJoined")}</Text>}
          </Card>
        ))}
      </ul>
      <Section divided title={t("candidates.areYou")} intro={t("candidates.areYouBody")}>
        {mine ? <Button to={`/candidates/${mine}`} variant="secondary">{t("candidates.yourPage")}</Button>
          : <Button to={currentUser ? `/places/${place.id}/candidates/new` : "/sign-up"} variant="secondary">{t("candidates.apply")}</Button>}
      </Section>
    </PageContainer>
  );
}
