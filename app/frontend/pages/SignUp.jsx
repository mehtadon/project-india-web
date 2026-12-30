import { useForm } from "@inertiajs/react";
import Field, { FieldGroup } from "../components/Field";
import Form from "../components/Form";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import PlacePicker, { NO_PLACE } from "../components/PlacePicker";
import Text from "../components/Text";
import TextLink from "../components/TextLink";
import { t } from "../lib/i18n";

export default function SignUp() {
  const { data, setData, post, processing, errors } = useForm({ name: "", email_address: "", password: "", ...NO_PLACE });
  const bind = (name) => ({ value: data[name], error: errors[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer>
      <PageHeader title={t("auth.signUpTitle")} subtitle={t("auth.signUpIntro")} />
      <Form onSubmit={() => post("/sign-up")} submit={t("auth.signUp")} processing={processing} width="narrow">
        <Field label={t("auth.name")} hint={t("auth.nameHint")} {...bind("name")} autoComplete="name" maxLength={60} required />
        <Field label={t("auth.email")} {...bind("email_address")} type="email" autoComplete="email" required />
        <Field label={t("auth.password")} hint={t("auth.passwordHint")} {...bind("password")} type="password" autoComplete="new-password" minLength={8} maxLength={72} required />
        <FieldGroup legend={t("auth.where")}>
          <PlacePicker value={data} onChange={(changes) => setData((current) => ({ ...current, ...changes }))} error={errors.place} />
        </FieldGroup>
        <Text tone="muted" size="small"><TextLink to="/privacy">{t("auth.agree")}</TextLink></Text>
      </Form>
      <Text tone="muted" size="small" className="mt-5">{t("auth.haveAccount")} <TextLink to="/sign-in">{t("auth.signIn")}</TextLink></Text>
    </PageContainer>
  );
}
