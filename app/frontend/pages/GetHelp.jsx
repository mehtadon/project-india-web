import { useForm } from "@inertiajs/react";
import Button from "../components/Button";
import Field, { FieldError } from "../components/Field";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import { t } from "../lib/i18n";

export default function GetHelp({ topics }) {
  const { data, setData, post, processing, errors } = useForm({
    name: "", contact: "", location: "", topic: topics[0], message: "", consent: false,
  });
  const bind = (name) => ({ value: data[name], error: errors[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer>
      <PageHeader title={t("help.title")} subtitle={t("help.intro")} />
      <form onSubmit={(e) => { e.preventDefault(); post("/get-help"); }} className="max-w-xl space-y-5">
        <Field label={t("help.name")} {...bind("name")} autoComplete="name" maxLength={60} required />
        <Field label={t("help.contact")} {...bind("contact")} maxLength={120} required />
        <Field label={t("help.location")} {...bind("location")} maxLength={120} required />
        <Field as="select" label={t("help.topic")} {...bind("topic")}>
          {topics.map((topic) => <option key={topic} value={topic}>{t(`help.topics.${topic}`)}</option>)}
        </Field>
        <Field as="textarea" label={t("help.message")} {...bind("message")} rows={4} maxLength={2000} optional />
        <p className="rounded-lg border border-gray-200 bg-gray-50 p-4 text-sm text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300">
          {t("help.warning")}
        </p>
        <div>
          <label className="flex items-center gap-3 py-2 text-gray-900 dark:text-gray-100">
            <input type="checkbox" checked={data.consent} onChange={(e) => setData("consent", e.target.checked)} required className="size-5 accent-gray-900 dark:accent-gray-100" />
            {t("help.consent")}
          </label>
          <FieldError>{errors.consented_at}</FieldError>
        </div>
        <Button type="submit" disabled={processing} className="w-full sm:w-auto">{t("help.submit")}</Button>
      </form>
    </PageContainer>
  );
}
