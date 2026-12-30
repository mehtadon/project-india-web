import { Link, useForm } from "@inertiajs/react";
import Button from "../components/Button";
import Field from "../components/Field";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import PlacePicker, { NO_PLACE } from "../components/PlacePicker";
import { t } from "../lib/i18n";

export default function SignUp() {
  const { data, setData, post, processing, errors } = useForm({ name: "", email_address: "", password: "", ...NO_PLACE });
  const bind = (name) => ({ value: data[name], error: errors[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer>
      <PageHeader title={t("auth.signUpTitle")} subtitle={t("auth.signUpIntro")} />
      <form onSubmit={(e) => { e.preventDefault(); post("/sign-up"); }} className="max-w-md space-y-5">
        <Field label={t("auth.name")} hint={t("auth.nameHint")} {...bind("name")} autoComplete="name" maxLength={60} required />
        <Field label={t("auth.email")} {...bind("email_address")} type="email" autoComplete="email" required />
        <Field label={t("auth.password")} hint={t("auth.passwordHint")} {...bind("password")} type="password" autoComplete="new-password" minLength={8} maxLength={72} required />
        <fieldset>
          <legend className="mb-3 text-lg font-semibold text-gray-900 dark:text-gray-100">{t("auth.where")}</legend>
          <PlacePicker value={data} onChange={(changes) => setData((current) => ({ ...current, ...changes }))} error={errors.place} />
        </fieldset>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          <Link href="/privacy" className="underline">{t("auth.agree")}</Link>
        </p>
        <Button type="submit" disabled={processing} className="w-full">{t("auth.signUp")}</Button>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          {t("auth.haveAccount")} <Link href="/sign-in" className="underline">{t("auth.signIn")}</Link>
        </p>
      </form>
    </PageContainer>
  );
}
