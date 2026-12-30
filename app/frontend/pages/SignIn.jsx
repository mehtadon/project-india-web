import { useForm } from "@inertiajs/react";
import Field from "../components/Field";
import Form from "../components/Form";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Text from "../components/Text";
import TextLink from "../components/TextLink";
import { t } from "../lib/i18n";

export default function SignIn() {
  const { data, setData, post, processing } = useForm({ email_address: "", password: "" });
  const bind = (name) => ({ value: data[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer>
      <PageHeader title={t("auth.signInTitle")} />
      <Form onSubmit={() => post("/sign-in")} submit={t("auth.signIn")} processing={processing} width="narrow">
        <Field label={t("auth.email")} {...bind("email_address")} type="email" autoComplete="username" required />
        <Field label={t("auth.password")} {...bind("password")} type="password" autoComplete="current-password" maxLength={72} required />
      </Form>
      <Text as="div" tone="muted" size="small" className="mt-5 flex max-w-md flex-wrap justify-between gap-2">
        <span>{t("auth.noAccount")} <TextLink to="/sign-up">{t("auth.signUp")}</TextLink></span>
        <TextLink to="/passwords/new">{t("auth.forgot")}</TextLink>
      </Text>
    </PageContainer>
  );
}
