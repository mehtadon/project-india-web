import { router } from "@inertiajs/react";
import ArrowLink from "../../components/ArrowLink";
import AreaHeader from "../../components/AreaHeader";
import { InkBar } from "../../components/Brand";
import ConfirmButton from "../../components/Confirm";
import EmptyState from "../../components/EmptyState";
import Heading from "../../components/Heading";
import List, { Row } from "../../components/List";
import ManifestoList, { ManifestoProgress } from "../../components/ManifestoList";
import Notice from "../../components/Notice";
import PageContainer from "../../components/PageContainer";
import Section from "../../components/Section";
import ShareButton from "../../components/ShareButton";
import Text from "../../components/Text";
import TextLink from "../../components/TextLink";
import { formatDate, t } from "../../lib/i18n";

export default function ManifestoShow({ place, manifesto, versions, manages }) {
  const older = manifesto && versions[0]?.id !== manifesto.id;
  const others = versions.filter((version) => version.id !== manifesto?.id);
  const title = t("manifesto.title", { place: place.name });

  return (
    <>
      <AreaHeader place={place} current="manifesto" manages={manages} />
      <PageContainer width="medium" className="flex flex-col gap-10">
        {older && <Notice tone="caution" icon="clock">{t("manifesto.older")} <TextLink to={`/places/${place.id}/manifesto`}>{t("manifesto.seeLatest")}</TextLink></Notice>}

        {manifesto ? (
          <>
            <header className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Text size="over" tone="ink" className="flex items-center gap-2"><InkBar small />{t("tabs.manifesto")}</Text>
                <ShareButton title={title} />
              </div>
              <Heading level={2} size="page">{title}</Heading>
              <Text size="lead" tone="soft" className="max-w-[36em]">{t("manifesto.intro", { place: place.name })}</Text>
              <Text size="small" tone="muted">{t("manifesto.basis", { ideas: manifesto.ideasCount, people: manifesto.residentsCount, date: formatDate(manifesto.createdAt) })}</Text>
            </header>
            <ManifestoProgress items={manifesto.items} />
            <ManifestoList items={manifesto.items} />
          </>
        ) : (
          <EmptyState action={<ArrowLink to={`/places/${place.id}`}>{t("home.ideas")}</ArrowLink>}>{t("manifesto.none")}</EmptyState>
        )}

        {others.length > 0 && (
          <Section title={t("manifesto.versions")} size="sub">
            <List>
              {others.map((version) => (
                <Row key={version.id} tight><TextLink to={`/manifestos/${version.id}`} quiet>{formatDate(version.createdAt)}</TextLink></Row>
              ))}
            </List>
          </Section>
        )}

        {manages && manifesto && (
          <ConfirmButton
            variant="dangerQuiet" icon="x" className="-ml-3.5 self-start"
            question={t("manifesto.confirmWithdraw")} onConfirm={() => router.delete(`/manifestos/${manifesto.id}`)}
          >
            {t("manifesto.withdraw")}
          </ConfirmButton>
        )}
      </PageContainer>
    </>
  );
}
