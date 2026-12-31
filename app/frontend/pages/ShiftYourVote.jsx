import { useState } from "react";
import BulletList from "../components/BulletList";
import Button from "../components/Button";
import Card, { CardIcon } from "../components/Card";
import { ChoiceGroup } from "../components/Choice";
import Disclosure from "../components/Disclosure";
import Facts from "../components/Facts";
import Heading from "../components/Heading";
import Icon from "../components/Icon";
import Notice from "../components/Notice";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Questions from "../components/Questions";
import Section from "../components/Section";
import ShareButton from "../components/ShareButton";
import SideIndex from "../components/SideIndex";
import Steps, { Step } from "../components/Steps";
import Text from "../components/Text";
import TextLink from "../components/TextLink";
import { BLANK_FORM_URLS, ECINET_ANDROID_URL, ECINET_IPHONE_URL, VOTER_PORTAL_URL } from "../config";
import { t, tParts } from "../lib/i18n";

const KINDS = ["shift", "new"];

// A title with a line under it, for an answer in a box.
function Choice({ kind }) {
  return (
    <span className="flex flex-col gap-1">
      <Text as="span" strong>{t(`shift.choices.${kind}.title`)}</Text>
      <Text as="span" size="small" tone="soft">{t(`shift.choices.${kind}.body`)}</Text>
    </span>
  );
}

// The guide to moving a voter registration (Form 8) or registering for the first time (Form 6).
// One question at the top picks which, and the steps below follow it.
export default function ShiftYourVote() {
  const [kind, setKind] = useState("shift");
  const form = t(`shift.form.${kind}`);
  const proofs = [
    <span key="rent" className="flex flex-col gap-1">{t("shift.ready.rent")}<Text as="span" size="small" tone="soft">{t("shift.ready.rentNote")}</Text></span>,
    ...t("shift.ready.proofs"),
  ];
  const index = [
    { id: "ready", label: t("shift.ready.title"), number: 1 },
    { id: "apply", label: t("shift.apply.short"), number: 2 },
    { id: "after", label: t("shift.after.title"), number: 3 },
    { id: "questions", label: t("shift.questionsTitle"), icon: "comment" },
  ];

  return (
    <>
      <PageContainer space="none" className="pt-14 pb-14">
        <PageHeader size="display" title={t("shift.title")} lead={t("shift.intro")} />
        <div className="mt-8 flex max-w-[860px] flex-col gap-8">
          <div className="flex flex-col gap-3">
            <ChoiceGroup
              legend={t("shift.question")} name="registered" value={kind} columns={2}
              options={KINDS.map((value) => ({ value, label: <Choice kind={value} /> }))}
              onChange={setKind}
            />
            <Text size="small" tone="soft">
              {tParts("shift.notSure", { link: <TextLink href={VOTER_PORTAL_URL}>{t("shift.notSureLink")}</TextLink> })}
            </Text>
          </div>
          <Notice tone="caution">{t("shift.warning")}</Notice>
        </div>
      </PageContainer>

      <PageContainer space="none" className="pb-20">
        <SideIndex label={t("shift.stepsLabel")} title={t("shift.stepsTitle")} items={index}>
          <div className="flex flex-col gap-16">
            <Steps>
              <Step id="ready" number={1} title={t("shift.ready.title")}>
                <BulletList look="ticks" items={t(`shift.ready.${kind}`)} />
                <div className="mt-3 flex flex-col gap-3">
                  <Heading level={3} size="card">{t("shift.ready.proofTitle")}</Heading>
                  <BulletList look="ruled" items={proofs} />
                  <Notice>{t("shift.ready.proofNote")}</Notice>
                </div>
              </Step>

              <Step id="apply" number={2} title={t("shift.apply.title", { form })}>
                <Text tone="soft">{t("shift.apply.intro")}</Text>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Card className="flex flex-col gap-4">
                    <CardIcon name="screen" />
                    <div className="flex flex-col gap-2">
                      <Heading level={3}>{t("shift.apply.online")}</Heading>
                      <Text size="small" tone="soft">{t("shift.apply.onlineBody", { how: t(`shift.apply.how.${kind}`) })}</Text>
                    </div>
                    <div className="mt-auto flex flex-col items-start gap-3">
                      <Button href={VOTER_PORTAL_URL} iconEnd="external">{t("shift.apply.openWebsite")}</Button>
                      <Text size="small" tone="soft">
                        {tParts("shift.apply.app", {
                          android: <TextLink href={ECINET_ANDROID_URL}>{t("shift.apply.android")}</TextLink>,
                          iphone: <TextLink href={ECINET_IPHONE_URL}>{t("shift.apply.iphone")}</TextLink>,
                        })}
                      </Text>
                    </div>
                  </Card>
                  <Card className="flex flex-col gap-4">
                    <CardIcon name="file" />
                    <div className="flex flex-col gap-2">
                      <Heading level={3}>{t("shift.apply.paper")}</Heading>
                      <Text size="small" tone="soft">{t("shift.apply.paperBody")}</Text>
                    </div>
                    <Button href={BLANK_FORM_URLS[kind]} variant="secondary" icon="printer" className="mt-auto self-start">{t("shift.apply.print", { form })}</Button>
                  </Card>
                </div>
                <Disclosure label={t("shift.apply.details", { form })}>
                  <Facts headings={t(`shift.apply.headings.${kind}`)} items={t(`shift.apply.fields.${kind}`)} />
                  {kind === "shift" && <Text size="small" tone="muted" className="mt-3">{t("shift.apply.paperNote")}</Text>}
                </Disclosure>
              </Step>

              <Step id="after" number={3} title={t("shift.after.title")}>
                <BulletList look="ruled" items={t("shift.after.items")} />
              </Step>
            </Steps>

            <Section id="questions" title={t("shift.questionsTitle")}>
              <Questions items={t("shift.questions")} />
            </Section>

            <div className="flex flex-col gap-6">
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
          </div>
        </SideIndex>
      </PageContainer>
    </>
  );
}
