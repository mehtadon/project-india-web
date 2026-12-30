import { useForm, usePage } from "@inertiajs/react";
import ArrowLink from "../components/ArrowLink";
import { InkBar } from "../components/Brand";
import Button from "../components/Button";
import Card from "../components/Card";
import { useConfirm } from "../components/Confirm";
import Disclosure from "../components/Disclosure";
import Field from "../components/Field";
import Form from "../components/Form";
import Heading from "../components/Heading";
import IdeaList from "../components/IdeaList";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import PlacePicker, { NO_PLACE } from "../components/PlacePicker";
import Section from "../components/Section";
import SideIndex from "../components/SideIndex";
import Text from "../components/Text";
import VoterRegistrationField from "../components/VoterRegistrationField";
import { t } from "../lib/i18n";

function Details({ user }) {
  const profile = useForm({ name: user.name, voter_registration: user.voterRegistration || "" });
  return (
    <section id="details" aria-label={t("account.details")}>
      <Form onSubmit={() => profile.patch("/account", { preserveScroll: true })} submit={t("common.save")} processing={profile.processing} errors={profile.errors} variant="secondary">
        <Field label={t("auth.name")} hint={t("auth.nameHint")} name="name" error={profile.errors.name} autoComplete="name" maxLength={60} required value={profile.data.name} onChange={(e) => profile.setData("name", e.target.value)} />
        <VoterRegistrationField columns={3} error={profile.errors.voter_registration} value={profile.data.voter_registration} onChange={(value) => profile.setData("voter_registration", value)} />
      </Form>
    </section>
  );
}

function Area({ user }) {
  const move = useForm({ ...NO_PLACE, voter_registration: "" });
  return (
    <Section id="area" title={t("account.area")}>
      <Card>
        <Disclosure
          label={t("account.move")}
          summary={<Heading level={3} size="card" className="flex min-w-0 items-center gap-3"><InkBar />{user.place.fullName}</Heading>}
        >
          <Form onSubmit={() => move.patch("/account")} submit={t("account.moveSave")} processing={move.processing} errors={move.errors} variant="secondary">
            <Text size="small" tone="soft">{t("account.moveNote")}</Text>
            <PlacePicker columns value={move.data} onChange={(changes) => move.setData((current) => ({ ...current, ...changes }))} error={move.errors.place} />
            <VoterRegistrationField required columns={3} hint={false} value={move.data.voter_registration} error={move.errors.voter_registration} onChange={(value) => move.setData("voter_registration", value)} />
          </Form>
        </Disclosure>
      </Card>
    </Section>
  );
}

function Removal() {
  const removal = useForm({ password: "" });
  const [ask, dialog] = useConfirm();
  const remove = async () => (await ask({ question: t("account.confirmDelete"), confirm: t("account.deleteButton") })) && removal.delete("/account");

  return (
    <Section id="delete" title={t("account.deleteTitle")}>
      <Card tone="danger">
        <Form onSubmit={remove} submit={t("account.deleteButton")} processing={removal.processing} variant="dangerQuiet">
          <Text size="small" tone="soft">{t("account.deleteBody")}</Text>
          <Field
            label={t("auth.password")} name="password" error={removal.errors.password} type="password" autoComplete="current-password" required
            value={removal.data.password} onChange={(e) => removal.setData("password", e.target.value)} className="max-w-[360px]"
          />
        </Form>
      </Card>
      {dialog}
    </Section>
  );
}

export default function Account({ email, workingOn }) {
  const { currentUser } = usePage().props;
  const parts = [
    { id: "details", label: t("account.details"), icon: "user" },
    workingOn.length > 0 && { id: "working", label: t("account.workingOn"), icon: "pencil" },
    { id: "area", label: t("account.area"), icon: "pin" },
    { id: "delete", label: t("account.deleteTitle"), icon: "trash" },
  ].filter(Boolean);

  return (
    <PageContainer className="flex flex-col gap-10">
      <PageHeader
        title={t("account.title")}
        action={<Button to="/sign-in" method="delete" variant="secondary" size="s">{t("nav.signOut")}</Button>}
      >
        <Text tone="soft" className="-mt-2">{email}</Text>
      </PageHeader>
      <SideIndex label={t("account.title")} items={parts}>
        <div className="flex max-w-[720px] flex-col gap-12">
          <Details user={currentUser} />
          {workingOn.length > 0 && (
            <Section id="working" title={t("account.workingOn")}>
              <IdeaList
                ideas={workingOn} pages={{ page: 1 }} path="/account" showPlace
                extra={(idea) => <ArrowLink to={`/ideas/${idea.id}/work`} icon="pencil" small className="mt-1 self-start">{t("work.link")}</ArrowLink>}
              />
            </Section>
          )}
          <Area user={currentUser} />
          <Removal />
        </div>
      </SideIndex>
    </PageContainer>
  );
}
