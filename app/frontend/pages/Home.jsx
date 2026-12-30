import { usePage } from "@inertiajs/react";
import Band from "../components/Band";
import { HeroMark, InkBar } from "../components/Brand";
import Button from "../components/Button";
import Heading from "../components/Heading";
import PageContainer from "../components/PageContainer";
import Plan from "../components/Plan";
import Split from "../components/Split";
import Text from "../components/Text";
import { t } from "../lib/i18n";

export default function Home() {
  const { currentUser } = usePage().props;
  const why = t("home.whyBody");

  return (
    <>
      <PageContainer space="l">
        <Split align="center">
          <div className="flex max-w-[820px] flex-col gap-6">
            <Text size="label" tone="soft" className="flex items-center gap-2"><InkBar />{t("home.question")}</Text>
            <Heading level={1} size="hero">{t("home.title")}</Heading>
            <Text size="lead" tone="soft" className="max-w-[36em]">{t("home.intro")}</Text>
            <div className="mt-2 flex flex-wrap gap-3">
              <Button to="/shift-your-vote" size="l" iconEnd="arrow-right">{t("home.shift")}</Button>
              <Button to="/ideas" size="l" variant="secondary">{t("home.ideas")}</Button>
            </div>
          </div>
          <HeroMark />
        </Split>
      </PageContainer>

      <Band>
        <PageContainer>
          <Split layout="head">
            <Heading level={2} size="display">{t("home.why")}</Heading>
            <div className="flex flex-col gap-5">
              {why.slice(0, -1).map((paragraph, i) => <Text key={paragraph} size="lead" tone={i === 0 ? "body" : "soft"}>{paragraph}</Text>)}
              <Heading level={3} size="section">{why.at(-1)}</Heading>
            </div>
          </Split>
        </PageContainer>
      </Band>

      <PageContainer as="section" aria-labelledby="plan" className="flex flex-col gap-10">
        <Heading level={2} size="display" id="plan">{t("home.planTitle")}</Heading>
        <Plan steps={t("home.plan")} />
      </PageContainer>

      {!currentUser && (
        <Band tone="contrast">
          <PageContainer className="flex flex-wrap items-center justify-between gap-8">
            <div className="flex max-w-[640px] flex-col gap-3">
              <Heading level={2} size="display">{t("home.joinTitle")}</Heading>
              <Text size="lead" tone="soft">{t("home.joinBody")}</Text>
            </div>
            <Button to="/sign-up" size="l" iconEnd="arrow-right">{t("home.join")}</Button>
          </PageContainer>
        </Band>
      )}
    </>
  );
}
