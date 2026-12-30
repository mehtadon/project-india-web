import { useForm } from "@inertiajs/react";
import Field from "../components/Field";
import Form from "../components/Form";
import Heading from "../components/Heading";
import PageContainer from "../components/PageContainer";
import Text from "../components/Text";
import TextLink from "../components/TextLink";
import { t } from "../lib/i18n";

export default function SignIn() {
  const { data, setData, post, processing } = useForm({ email_address: "", password: "" });
  const bind = (name) => ({ name, value: data[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer width="narrow" space="l" className="flex flex-col gap-8">
      <Heading level={1}>{t("auth.signInTitle")}</Heading>
      <Form onSubmit={() => post("/sign-in")} submit={t("auth.signIn")} processing={processing} size="l" block>
        <Field label={t("auth.email")} {...bind("email_address")} type="email" autoComplete="username" required />
        <Field
          label={t("auth.password")} labelAction={<TextLink to="/passwords/new" small>{t("auth.forgot")}</TextLink>}
          {...bind("password")} type="password" autoComplete="current-password" maxLength={72} required
        />
      </Form>
      <Text size="small" tone="soft" className="text-center">{t("auth.noAccount")} <TextLink to="/sign-up">{t("auth.signUp")}</TextLink></Text>
    </PageContainer>
  );
}
