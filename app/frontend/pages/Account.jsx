import { useForm, usePage } from "@inertiajs/react";
import Button from "../components/Button";
import Field from "../components/Field";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import PlacePicker, { NO_PLACE } from "../components/PlacePicker";
import { t } from "../lib/i18n";

const headingClass = "mb-3 text-xl font-semibold text-gray-900 dark:text-gray-100";
const noteClass = "mb-4 text-gray-600 dark:text-gray-400";

export default function Account({ email }) {
  const { currentUser } = usePage().props;
  const profile = useForm({ name: currentUser.name });
  const move = useForm({ ...NO_PLACE });
  const removal = useForm({ password: "" });

  return (
    <PageContainer>
      <PageHeader title={t("account.title")} subtitle={email} />
      <div className="max-w-md space-y-12">
        <form onSubmit={(e) => { e.preventDefault(); profile.patch("/account"); }} className="space-y-4">
          <Field label={t("auth.name")} hint={t("auth.nameHint")} error={profile.errors.name} maxLength={60} required value={profile.data.name} onChange={(e) => profile.setData("name", e.target.value)} />
          <Button type="submit" variant="secondary" disabled={profile.processing}>{t("common.save")}</Button>
        </form>

        <section>
          <h2 className={headingClass}>{t("account.area")}</h2>
          <p className="mb-3 text-gray-900 dark:text-gray-100">{currentUser.place.fullName}</p>
          <details>
            <summary className="cursor-pointer py-2 text-gray-900 underline dark:text-gray-100">{t("account.move")}</summary>
            <form onSubmit={(e) => { e.preventDefault(); move.patch("/account"); }} className="mt-3 space-y-4">
              <p className={noteClass}>{t("account.moveNote")}</p>
              <PlacePicker value={move.data} onChange={(changes) => move.setData((current) => ({ ...current, ...changes }))} error={move.errors.place} />
              <Button type="submit" disabled={move.processing}>{t("account.moveSave")}</Button>
            </form>
          </details>
        </section>

        <section>
          <h2 className={headingClass}>{t("account.deleteTitle")}</h2>
          <p className={noteClass}>{t("account.deleteBody")}</p>
          <form
            onSubmit={(e) => { e.preventDefault(); if (window.confirm(t("account.confirmDelete"))) removal.delete("/account"); }}
            className="space-y-4"
          >
            <Field label={t("auth.password")} error={removal.errors.password} type="password" autoComplete="current-password" required value={removal.data.password} onChange={(e) => removal.setData("password", e.target.value)} />
            <Button type="submit" variant="secondary" disabled={removal.processing}>{t("account.deleteButton")}</Button>
          </form>
        </section>
      </div>
    </PageContainer>
  );
}
