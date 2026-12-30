import { useForm } from "@inertiajs/react";
import Button from "../../components/Button";
import Field from "../../components/Field";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { t } from "../../lib/i18n";

export default function EditPassword({ token }) {
  const { data, setData, patch, processing, errors } = useForm({ password: "" });

  return (
    <PageContainer>
      <PageHeader title={t("auth.chooseTitle")} />
      <form onSubmit={(e) => { e.preventDefault(); patch(`/passwords/${token}`); }} className="max-w-md space-y-5">
        <Field
          label={t("auth.newPassword")} hint={t("auth.passwordHint")} error={errors.password} type="password" autoComplete="new-password"
          minLength={8} maxLength={72} required value={data.password} onChange={(e) => setData("password", e.target.value)}
        />
        <Button type="submit" disabled={processing} className="w-full">{t("auth.change")}</Button>
      </form>
    </PageContainer>
  );
}
