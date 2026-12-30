import { useForm } from "@inertiajs/react";
import Field from "../../components/Field";
import Form from "../../components/Form";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { t } from "../../lib/i18n";

export default function NewPassword() {
  const { data, setData, post, processing } = useForm({ email_address: "" });

  return (
    <PageContainer>
      <PageHeader title={t("auth.resetTitle")} subtitle={t("auth.resetIntro")} />
      <Form onSubmit={() => post("/passwords")} submit={t("auth.sendLink")} processing={processing} width="narrow">
        <Field label={t("auth.email")} type="email" autoComplete="username" required value={data.email_address} onChange={(e) => setData("email_address", e.target.value)} />
      </Form>
    </PageContainer>
  );
}
