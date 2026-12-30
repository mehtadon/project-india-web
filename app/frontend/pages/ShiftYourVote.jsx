import BulletList from "../components/BulletList";
import Button from "../components/Button";
import Card, { CardIcon } from "../components/Card";
import Facts from "../components/Facts";
import Heading from "../components/Heading";
import Icon from "../components/Icon";
import Notice from "../components/Notice";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import ShareButton from "../components/ShareButton";
import SideIndex from "../components/SideIndex";
import Steps, { Step } from "../components/Steps";
import Text from "../components/Text";
import TextLink from "../components/TextLink";
import { BLANK_FORM_URL, VOTER_PORTAL_URL } from "../config";
import { t, tParts } from "../lib/i18n";

const ICONS = ["screen", "file"];

// What each step shows besides its title and intro.
function StepBody({ step, index }) {
  if (index === 0) return <BulletList look="ticks" items={step.items} />;
  if (step.ways) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {step.ways.map((way, i) => (
          <Card key={way.title} className="flex flex-col gap-4">
            <CardIcon name={ICONS[i]} />
            <div className="flex flex-col gap-2">
              <Heading level={3}>{way.title}</Heading>
              <Text size="small" tone="soft">{way.body}</Text>
            </div>
            {i === 0
              ? <Button href={VOTER_PORTAL_URL} iconEnd="external" className="mt-auto self-start">{way.action}</Button>
              : <Button href={BLANK_FORM_URL} variant="secondary" icon="printer" className="mt-auto self-start">{way.action}</Button>}
          </Card>
        ))}
      </div>
    );
  }
  if (!step.items) return <Facts headings={t("shift.exampleHeadings")} items={t("shift.example")} />;
  return <BulletList look="ruled" items={step.items} />;
}

export default function ShiftYourVote() {
  const steps = t("shift.steps");
  const before = t("shift.before");

  return (
    <>
      <PageContainer space="none" className="pt-14 pb-12">
        <PageHeader size="display" title={t("shift.title")} lead={t("shift.intro")}>
          <Notice tone="caution" className="mt-3 max-w-[860px]">
            <Heading level={2} size="label" className="mb-2">{t("shift.beforeTitle")}</Heading>
            <BulletList items={before.map((item, i) => (i === before.length - 1 ? tParts("shift.before.2", { help: <TextLink to="/get-help">{t("shift.beforeHelp")}</TextLink> }) : item))} />
          </Notice>
        </PageHeader>
      </PageContainer>

      <PageContainer space="none" className="pb-20">
        <SideIndex
          label={t("shift.stepsLabel")} title={t("shift.stepsTitle")}
          items={steps.map((step, i) => ({ id: `step-${i + 1}`, label: step.title, number: i + 1 }))}
        >
          <div className="flex flex-col gap-12">
            <Steps>
              {steps.map((step, i) => (
                <Step key={step.title} id={`step-${i + 1}`} number={i + 1} title={step.title}>
                  {step.intro && <Text tone="soft">{step.intro}</Text>}
                  <StepBody step={step} index={i} />
                  {step.note && <Notice>{step.note}</Notice>}
                </Step>
              ))}
            </Steps>

            <Card tone="sunk" className="flex flex-wrap items-center justify-between gap-6">
              <div className="flex max-w-[520px] flex-col gap-2">
                <Heading level={2} size="sub">{t("shift.helpTitle")}</Heading>
                <Text tone="soft">{t("shift.helpBody")}</Text>
                <Text size="small" tone="muted" className="flex items-center gap-2"><Icon name="phone" size="s" />{t("shift.helpline")}</Text>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button to="/get-help" variant="secondary" iconEnd="arrow-right">{t("shift.help")}</Button>
                <ShareButton title={t("shift.title")} size="m" />
              </div>
            </Card>
            <Text size="caption" tone="muted">{t("shift.source")}</Text>
          </div>
        </SideIndex>
      </PageContainer>
    </>
  );
}
