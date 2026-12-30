import { useForm } from "@inertiajs/react";
import Button from "../../components/Button";
import Field from "../../components/Field";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { t } from "../../lib/i18n";

export default function NewPassword() {
  const { data, setData, post, processing } = useForm({ email_address: "" });

  return (
    <PageContainer>
      <PageHeader title={t("auth.resetTitle")} subtitle={t("auth.resetIntro")} />
      <form onSubmit={(e) => { e.preventDefault(); post("/passwords"); }} className="max-w-md space-y-5">
        <Field label={t("auth.email")} type="email" autoComplete="username" required value={data.email_address} onChange={(e) => setData("email_address", e.target.value)} />
        <Button type="submit" disabled={processing} className="w-full">{t("auth.sendLink")}</Button>
      </form>
    </PageContainer>
  );
}
