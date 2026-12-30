import { useForm } from "@inertiajs/react";
import { FieldGroup } from "../components/Field";
import Field from "../components/Field";
import Form from "../components/Form";
import Heading from "../components/Heading";
import Notice from "../components/Notice";
import PageContainer from "../components/PageContainer";
import PlacePicker, { NO_PLACE } from "../components/PlacePicker";
import Text from "../components/Text";
import TextLink from "../components/TextLink";
import VoterRegistrationField from "../components/VoterRegistrationField";
import { t, tParts } from "../lib/i18n";

// Starts with the area of the idea someone just voted on.
const placeOf = (vote) => (vote ? { ...NO_PLACE, state_id: vote.stateId, city_id: vote.cityId, area_id: vote.areaId } : NO_PLACE);

export default function SignUp({ pendingVote }) {
  const { data, setData, post, processing, errors } = useForm({ name: "", email_address: "", password: "", voter_registration: "", ...placeOf(pendingVote) });
  const bind = (name) => ({ name, value: data[name], error: errors[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer width="narrow" className="flex flex-col gap-8">
      {pendingVote && <Notice tone="ink" icon="up">{t("auth.pendingVote", { title: pendingVote.title })}</Notice>}
      <header className="flex flex-col gap-3">
        <Heading level={1}>{t("auth.signUpTitle")}</Heading>
        <Text tone="soft">{t("auth.signUpIntro")}</Text>
      </header>
      <Form onSubmit={() => post("/sign-up")} submit={t("auth.signUp")} processing={processing} errors={errors} size="l" block>
        <Field label={t("auth.name")} hint={t("auth.nameHint")} {...bind("name")} autoComplete="name" maxLength={60} required />
        <Field label={t("auth.email")} {...bind("email_address")} type="email" autoComplete="email" required />
        <Field label={t("auth.password")} hint={t("auth.passwordHint")} {...bind("password")} type="password" autoComplete="new-password" minLength={8} maxLength={72} required />
        <FieldGroup legend={t("auth.where")} size="title" className="pt-2">
          <PlacePicker value={data} onChange={(changes) => setData((current) => ({ ...current, ...changes }))} error={errors.place} />
        </FieldGroup>
        <VoterRegistrationField required value={data.voter_registration} error={errors.voter_registration} onChange={(value) => setData("voter_registration", value)} />
        <Text size="small" tone="soft">{tParts("auth.agree", { link: <TextLink to="/privacy">{t("auth.agreeLink")}</TextLink> })}</Text>
      </Form>
      <Text size="small" tone="soft" className="text-center">{t("auth.haveAccount")} <TextLink to="/sign-in">{t("auth.signIn")}</TextLink></Text>
    </PageContainer>
  );
}
