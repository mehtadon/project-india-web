import { useForm } from "@inertiajs/react";
import Field from "../../components/Field";
import Form from "../../components/Form";
import Heading from "../../components/Heading";
import PageContainer from "../../components/PageContainer";
import { t } from "../../lib/i18n";

export default function EditPassword({ token }) {
  const { data, setData, patch, processing, errors } = useForm({ password: "" });

  return (
    <PageContainer width="narrow" space="l" className="flex flex-col gap-8">
      <Heading level={1}>{t("auth.chooseTitle")}</Heading>
      <Form onSubmit={() => patch(`/passwords/${token}`)} submit={t("auth.change")} processing={processing} size="l" block>
        <Field
          label={t("auth.newPassword")} hint={t("auth.passwordHint")} error={errors.password} name="password" type="password" autoComplete="new-password"
          minLength={8} maxLength={72} required value={data.password} onChange={(e) => setData("password", e.target.value)}
        />
      </Form>
    </PageContainer>
  );
}
