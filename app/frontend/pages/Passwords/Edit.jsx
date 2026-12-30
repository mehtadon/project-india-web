import { useForm } from "@inertiajs/react";
import Field from "../../components/Field";
import Form from "../../components/Form";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { t } from "../../lib/i18n";

export default function EditPassword({ token }) {
  const { data, setData, patch, processing, errors } = useForm({ password: "" });

  return (
    <PageContainer>
      <PageHeader title={t("auth.chooseTitle")} />
      <Form onSubmit={() => patch(`/passwords/${token}`)} submit={t("auth.change")} processing={processing} width="narrow">
        <Field
          label={t("auth.newPassword")} hint={t("auth.passwordHint")} error={errors.password} type="password" autoComplete="new-password"
          minLength={8} maxLength={72} required value={data.password} onChange={(e) => setData("password", e.target.value)}
        />
      </Form>
    </PageContainer>
  );
}
