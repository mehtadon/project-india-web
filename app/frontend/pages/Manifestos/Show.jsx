import { router } from "@inertiajs/react";
import Actions from "../../components/Actions";
import Button from "../../components/Button";
import Card from "../../components/Card";
import Notice from "../../components/Notice";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import PlaceTabs from "../../components/PlaceTabs";
import Section from "../../components/Section";
import ShareButton from "../../components/ShareButton";
import Text from "../../components/Text";
import TextButton from "../../components/TextButton";
import TextLink from "../../components/TextLink";
import { formatDate, t } from "../../lib/i18n";

function answersText({ yes, partly, no }) {
  if (yes + partly + no === 0) return t("manifesto.noAnswers");
  return t("manifesto.answers", { yes, partly, no });
}

function Item({ item }) {
  return (
    <Card to={`/demands/${item.id}`} title={`${item.position}. ${item.title}`} level={2}>
      <Text size="small">{t(`progress.${item.progress}`)}</Text>
      <Text tone="muted" size="small">
        {[t(`topics.${item.topic}`), t("ideas.supports", { count: item.supportsCount }), answersText(item.answers)].join(" · ")}
      </Text>
    </Card>
  );
}

export default function ManifestoShow({ place, manifesto, versions, manages }) {
  const older = manifesto && versions[0]?.id !== manifesto.id;
  const others = versions.filter((version) => version.id !== manifesto?.id);
  const done = manifesto?.items.filter((item) => item.progress === "done").length;

  return (
    <PageContainer>
      <PageHeader title={t("manifesto.title", { place: place.name })} subtitle={place.parentName} />
      <PlaceTabs place={place} current="manifesto" />
      {older && <Notice>{t("manifesto.older")} <TextLink to={`/places/${place.id}/manifesto`}>{t("manifesto.seeLatest")}</TextLink></Notice>}

      {manifesto ? (
        <>
          <Text className="mb-2">{t("manifesto.intro", { place: place.name })}</Text>
          <Text tone="muted" size="small" className="mb-6">
            {t("manifesto.basis", { ideas: manifesto.ideasCount, people: manifesto.residentsCount, date: formatDate(manifesto.createdAt) })}{" "}
            {t("manifesto.done", { done, total: manifesto.items.length })}
          </Text>
          <ol className="space-y-3">{manifesto.items.map((item) => <Item key={item.id} item={item} />)}</ol>
          <Actions className="mt-8"><ShareButton title={t("manifesto.title", { place: place.name })} /></Actions>
        </>
      ) : (
        <>
          <Text tone="muted" className="mb-6">{t("manifesto.none")}</Text>
          <Button to={`/places/${place.id}`} variant="secondary">{t("home.ideas")}</Button>
        </>
      )}

      {others.length > 0 && (
        <Section title={t("manifesto.versions")}>
          <ul>{others.map((version) => <li key={version.id}><TextLink to={`/manifestos/${version.id}`} small>{formatDate(version.createdAt)}</TextLink></li>)}</ul>
        </Section>
      )}
      {manages && manifesto && (
        <Actions className="mt-10">
          <TextLink to={`/places/${place.id}/manage`} small>{t("manage.link")}</TextLink>
          <TextButton onClick={() => window.confirm(t("manifesto.confirmWithdraw")) && router.delete(`/manifestos/${manifesto.id}`)}>{t("manifesto.withdraw")}</TextButton>
        </Actions>
      )}
    </PageContainer>
  );
}
