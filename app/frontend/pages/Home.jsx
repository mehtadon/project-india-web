import { usePage } from "@inertiajs/react";
import Actions from "../components/Actions";
import Button from "../components/Button";
import CalloutSection from "../components/CalloutSection";
import Card from "../components/Card";
import Heading from "../components/Heading";
import PageContainer from "../components/PageContainer";
import Section from "../components/Section";
import Text from "../components/Text";
import TextLink from "../components/TextLink";
import { t } from "../lib/i18n";

export default function Home() {
  const { currentUser } = usePage().props;

  return (
    <PageContainer wide>
      <section className="mx-auto mb-16 max-w-2xl text-center">
        <Text tone="muted" className="mb-3">{t("home.question")}</Text>
        <Heading level={1} size="hero" className="mb-5">{t("home.title")}</Heading>
        <Text tone="muted" size="large" className="mb-8">{t("home.intro")}</Text>
        <Actions center>
          <Button to="/shift-your-vote">{t("home.shift")}</Button>
          <Button to="/ideas" variant="secondary">{t("home.ideas")}</Button>
        </Actions>
      </section>

      <Section title={t("home.why")} className="mx-auto max-w-2xl">
        {t("home.whyBody").map((paragraph) => <Text key={paragraph} className="mb-4">{paragraph}</Text>)}
      </Section>

      <Section id="plan" title={t("home.planTitle")}>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t("home.plan").map((step, i) => (
            <Card key={step.title} title={`${i + 1}. ${step.title}`}>
              <Text tone="muted">{step.body}</Text>
              {step.link && <TextLink to={step.link} small>{step.action}</TextLink>}
            </Card>
          ))}
        </ol>
      </Section>

      {!currentUser && (
        <CalloutSection title={t("home.joinTitle")} description={t("home.joinBody")}>
          <Button to="/sign-up">{t("home.join")}</Button>
        </CalloutSection>
      )}
    </PageContainer>
  );
}
