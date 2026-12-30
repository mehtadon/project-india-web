import Actions from "../components/Actions";
import BulletList from "../components/BulletList";
import Button from "../components/Button";
import CalloutSection from "../components/CalloutSection";
import Card from "../components/Card";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import ShareButton from "../components/ShareButton";
import Table from "../components/Table";
import Text from "../components/Text";
import { BLANK_FORM_URL, VOTER_PORTAL_URL } from "../config";
import { t } from "../lib/i18n";

export default function ShiftYourVote() {
  return (
    <PageContainer>
      <PageHeader title={t("shift.title")} subtitle={t("shift.intro")} />
      <Card as="section" quiet title={t("shift.beforeTitle")} level={2}>
        <BulletList items={t("shift.before")} />
      </Card>

      <ol>
        {t("shift.steps").map((step, i) => (
          <li key={step.title}>
            <Section title={`${i + 1}. ${step.title}`} intro={step.intro}>
              {step.items ? <BulletList items={step.items} /> : <Table headings={t("shift.exampleHeadings")} rows={t("shift.example")} />}
              {step.note && <Text className="mt-3">{step.note}</Text>}
              {step.portal && (
                <Actions className="mt-4">
                  <Button href={VOTER_PORTAL_URL}>{step.portal}</Button>
                  <Button href={BLANK_FORM_URL} variant="secondary">{step.print}</Button>
                </Actions>
              )}
            </Section>
          </li>
        ))}
      </ol>

      <CalloutSection title={t("shift.helpTitle")} description={t("shift.helpBody")} note={t("shift.helpline")}>
        <Button to="/get-help">{t("shift.help")}</Button>
        <ShareButton title={t("shift.title")} />
      </CalloutSection>
      <Text tone="muted" size="small" className="mt-6">{t("shift.source")}</Text>
    </PageContainer>
  );
}
