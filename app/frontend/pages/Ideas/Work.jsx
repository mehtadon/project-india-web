import { router, useForm } from "@inertiajs/react";
import ArrowLink from "../../components/ArrowLink";
import Avatar from "../../components/Avatar";
import { PhaseBadge } from "../../components/Badge";
import Button from "../../components/Button";
import Card from "../../components/Card";
import { ChoiceGroup } from "../../components/Choice";
import { useConfirm } from "../../components/Confirm";
import Field from "../../components/Field";
import FileField from "../../components/FileField";
import Form from "../../components/Form";
import Heading from "../../components/Heading";
import InlineField from "../../components/InlineField";
import List, { Row } from "../../components/List";
import PageContainer from "../../components/PageContainer";
import Rule from "../../components/Rule";
import Split, { Sticky } from "../../components/Split";
import { StorySummary } from "../../components/Story";
import Text from "../../components/Text";
import TextLink from "../../components/TextLink";
import { t } from "../../lib/i18n";

const NEXT = { open: "taken_up", taken_up: "filed", filed: "in_progress", in_progress: "done" };

function StepForm({ idea, phases, needsReason, today }) {
  const { data, setData, post, processing, errors } = useForm({
    phase: NEXT[idea.phase] || idea.phase, happened_on: today, office: "", reference_number: "", story: "", letter: null, photo: null,
  });
  const bind = (name) => ({ name, value: data[name], error: errors[name], onChange: (e) => setData(name, e.target.value) });
  const reason = needsReason.includes(data.phase);
  const filed = data.phase === "filed";

  return (
    <Form onSubmit={() => post(`/ideas/${idea.id}/steps`)} submit={t("work.save")} processing={processing} errors={errors} size="l" cancel={`/ideas/${idea.id}`} spaced>
      <ChoiceGroup
        legend={t("work.phase")} name="phase" value={data.phase} columns={2} error={errors.phase} onChange={(phase) => setData("phase", phase)}
        options={phases.map((phase) => ({
          value: phase,
          label: <span className="flex flex-col items-start gap-2"><PhaseBadge phase={phase} /><Text as="span" size="small" tone="soft">{t(`work.about.${phase}`)}</Text></span>,
        }))}
      />
      <div className={`grid grid-cols-1 gap-6 ${filed ? "sm:grid-cols-2" : ""}`}>
        <Field type="date" label={t("work.date")} max={today} required {...bind("happened_on")} />
        {filed && <Field label={t("work.reference")} maxLength={100} optional {...bind("reference_number")} />}
      </div>
      {["taken_up", "filed"].includes(data.phase) && <Field label={t("work.office")} hint={t("work.officeHint")} maxLength={150} optional {...bind("office")} />}
      {filed && <FileField documents label={t("work.letter")} hint={t("work.letterHint")} optional onChange={(file) => setData("letter", file)} />}
      <FileField label={t("work.photo")} hint={t("work.photoHint")} error={errors.files} optional onChange={(file) => setData("photo", file)} />
      <Field
        as="textarea" rows={6} maxLength={5000} label={reason ? t("work.reason") : t("work.story")} hint={reason ? undefined : t("work.storyHint")}
        required={reason} optional={!reason} {...bind("story")}
      />
    </Form>
  );
}

function People({ idea, people, canAddPeople }) {
  const add = useForm({ email_address: "" });
  const [ask, dialog] = useConfirm();
  const me = people.find((person) => person.me);
  const remove = async (person) => {
    const question = t("work.confirmRemove", { name: person.name });
    if (await ask({ question, confirm: person.me ? t("work.stepBack") : t("manage.remove") })) router.delete(`/collaborators/${person.id}`, { preserveScroll: true });
  };

  return (
    <Card as="section" aria-labelledby="people" className="flex flex-col gap-4">
      <Heading level={2} size="sub" id="people">{t("work.people")}</Heading>
      {people.length === 0 ? <Text tone="muted">{t("work.noPeople")}</Text> : (
        <List>
          {people.map((person) => (
            <Row
              key={person.id} tight start={<Avatar name={person.name} size="m" you={person.me} />}
              end={canAddPeople && !person.me && <Button variant="quiet" size="s" icon="x" label={t("work.removePerson", { name: person.name })} onClick={() => remove(person)} />}
            >
              <Text as="span" strong>{person.name}</Text>
              {person.me && <Text as="span" size="caption" tone="muted">{t("work.you")}</Text>}
            </Row>
          ))}
        </List>
      )}
      {canAddPeople && (
        <InlineField
          label={t("admin.coordinatorEmail")} hint={t("work.addPersonHint")} button={t("work.addPerson")} processing={add.processing} error={add.errors.email_address}
          type="email" required value={add.data.email_address} onChange={(e) => add.setData("email_address", e.target.value)}
          onSubmit={() => add.post(`/ideas/${idea.id}/collaborators`, { preserveScroll: true, onSuccess: () => add.reset() })}
        />
      )}
      {me && (
        <>
          <Rule />
          <Button variant="dangerQuiet" className="-ml-3.5 self-start" onClick={() => remove(me)}>{t("work.stepBack")}</Button>
        </>
      )}
      {dialog}
    </Card>
  );
}

export default function IdeaWork({ idea, phases, needsReason, today, steps, letters, people, canAddPeople }) {
  const [ask, dialog] = useConfirm();
  const letterOf = (step) => letters.find((letter) => letter.stepId === step.id);
  const undo = async (step) => (await ask({ question: t("work.confirmUndo"), confirm: t("work.undo") })) && router.delete(`/steps/${step.id}`, { preserveScroll: true });

  return (
    <PageContainer space="none" className="flex flex-col gap-8 pt-8 pb-[88px]">
      <header className="flex max-w-[720px] flex-col gap-4">
        <ArrowLink to={`/ideas/${idea.id}`} back muted small className="self-start">{t("work.back")}</ArrowLink>
        <Text size="small" tone="muted">{idea.title}</Text>
        <Heading level={1}>{t("work.title")}</Heading>
        <Text size="lead" tone="soft">{t("work.intro")}</Text>
      </header>
      <Split>
        <StepForm key={steps.length} idea={idea} phases={phases} needsReason={needsReason} today={today} />
        <Sticky as="aside" aria-label={t("work.people")}>
          <People idea={idea} people={people} canAddPeople={canAddPeople} />
          {steps.length > 0 && (
            <Card as="section" tone="sunk" aria-labelledby="so-far" className="flex flex-col gap-3">
              <Heading level={2} size="card" id="so-far">{t("story.title")}</Heading>
              <StorySummary
                steps={steps}
                extra={(step) => (letterOf(step) || step === steps[0]) && (
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                    {letterOf(step) && <TextLink href={letterOf(step).path} small>{t("work.seeLetter")}</TextLink>}
                    {step === steps[0] && <Button variant="dangerQuiet" size="s" className="-ml-3.5" onClick={() => undo(step)}>{t("work.undo")}</Button>}
                  </div>
                )}
              />
            </Card>
          )}
        </Sticky>
      </Split>
      {dialog}
    </PageContainer>
  );
}
