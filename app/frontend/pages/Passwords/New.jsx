import { useForm } from "@inertiajs/react";
import ArrowLink from "../../components/ArrowLink";
import Field from "../../components/Field";
import Form from "../../components/Form";
import Heading from "../../components/Heading";
import PageContainer from "../../components/PageContainer";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

export default function NewPassword() {
  const { data, setData, post, processing } = useForm({ email_address: "" });

  return (
    <PageContainer width="narrow" space="l" className="flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <Heading level={1}>{t("auth.resetTitle")}</Heading>
        <Text tone="soft">{t("auth.resetIntro")}</Text>
      </header>
      <Form onSubmit={() => post("/passwords")} submit={t("auth.sendLink")} processing={processing} size="l" block>
        <Field label={t("auth.email")} name="email_address" type="email" autoComplete="username" required value={data.email_address} onChange={(e) => setData("email_address", e.target.value)} />
      </Form>
      <ArrowLink to="/sign-in" back small className="self-start">{t("auth.signIn")}</ArrowLink>
    </PageContainer>
  );
}
