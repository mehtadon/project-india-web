import { Link, useForm } from "@inertiajs/react";
import Button from "../components/Button";
import Field from "../components/Field";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import { t } from "../lib/i18n";

export default function SignIn() {
  const { data, setData, post, processing } = useForm({ email_address: "", password: "" });
  const bind = (name) => ({ value: data[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer>
      <PageHeader title={t("auth.signInTitle")} />
      <form onSubmit={(e) => { e.preventDefault(); post("/sign-in"); }} className="max-w-md space-y-5">
        <Field label={t("auth.email")} {...bind("email_address")} type="email" autoComplete="username" required />
        <Field label={t("auth.password")} {...bind("password")} type="password" autoComplete="current-password" maxLength={72} required />
        <Button type="submit" disabled={processing} className="w-full">{t("auth.signIn")}</Button>
        <p className="flex flex-wrap justify-between gap-2 text-sm text-gray-600 dark:text-gray-400">
          <span>{t("auth.noAccount")} <Link href="/sign-up" className="underline">{t("auth.signUp")}</Link></span>
          <Link href="/passwords/new" className="underline">{t("auth.forgot")}</Link>
        </p>
      </form>
    </PageContainer>
  );
}
