import Button from "../components/Button";
import CalloutSection from "../components/CalloutSection";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import ShareButton from "../components/ShareButton";
import { BLANK_FORM_URL, VOTER_PORTAL_URL } from "../config";
import { t } from "../lib/i18n";

function List({ items }) {
  return (
    <ul className="list-disc space-y-1 pl-5 leading-relaxed text-gray-700 dark:text-gray-300">
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

function FormGuide() {
  const [field, answer] = t("shift.exampleHeadings");
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className="border-b border-gray-300 text-gray-900 dark:border-gray-700 dark:text-gray-100">
          <th className="w-2/5 py-2 pr-3 font-semibold">{field}</th>
          <th className="py-2 font-semibold">{answer}</th>
        </tr>
      </thead>
      <tbody>
        {t("shift.example").map(([name, value]) => (
          <tr key={name} className="border-b border-gray-200 align-top text-gray-700 dark:border-gray-800 dark:text-gray-300">
            <td className="py-2 pr-3">{name}</td>
            <td className="py-2">{value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ShiftYourVote() {
  return (
    <PageContainer>
      <PageHeader title={t("shift.title")} subtitle={t("shift.intro")} />

      <section className="mb-8 rounded-lg border border-gray-200 bg-gray-50 p-5 dark:border-gray-800 dark:bg-gray-900">
        <h2 className="mb-2 font-semibold text-gray-900 dark:text-gray-100">{t("shift.beforeTitle")}</h2>
        <List items={t("shift.before")} />
      </section>

      <ol className="mb-10 space-y-8">
        {t("shift.steps").map((step, i) => (
          <li key={step.title}>
            <h2 className="mb-2 text-xl font-semibold text-gray-900 dark:text-gray-100">{i + 1}. {step.title}</h2>
            {step.intro && <p className="mb-2 text-gray-700 dark:text-gray-300">{step.intro}</p>}
            {step.items ? <List items={step.items} /> : <FormGuide />}
            {step.note && <p className="mt-3 text-gray-700 dark:text-gray-300">{step.note}</p>}
            {step.portal && (
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button href={VOTER_PORTAL_URL}>{step.portal}</Button>
                <Button href={BLANK_FORM_URL} variant="secondary">{step.print}</Button>
              </div>
            )}
          </li>
        ))}
      </ol>

      <CalloutSection title={t("shift.helpTitle")} description={t("shift.helpBody")}>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/get-help">{t("shift.help")}</Button>
          <ShareButton title={t("shift.title")} />
        </div>
        <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">{t("shift.helpline")}</p>
      </CalloutSection>
      <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">{t("shift.source")}</p>
    </PageContainer>
  );
}
