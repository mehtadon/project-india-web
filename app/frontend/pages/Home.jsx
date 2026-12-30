import { Link, usePage } from "@inertiajs/react";
import Button from "../components/Button";
import CalloutSection from "../components/CalloutSection";
import { t } from "../lib/i18n";

function Step({ number, step }) {
  return (
    <li className="flex flex-col rounded-lg border border-gray-200 p-5 dark:border-gray-800">
      <h3 className="mb-1 font-semibold text-gray-900 dark:text-gray-100">{number}. {step.title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{step.body}</p>
      {step.soon && <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">{t("home.soon")}</p>}
      {step.link && (
        <Link href={step.link} className="mt-2 py-1 text-sm font-medium text-gray-900 underline dark:text-gray-100">{step.action}</Link>
      )}
    </li>
  );
}

export default function Home() {
  const { currentUser } = usePage().props;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <section className="mx-auto max-w-2xl py-14 text-center sm:py-20">
        <p className="mb-3 text-gray-600 dark:text-gray-400">{t("home.question")}</p>
        <h1 className="mb-5 text-3xl font-bold tracking-tight text-balance text-gray-900 sm:text-5xl dark:text-gray-100">{t("home.title")}</h1>
        <p className="mb-8 text-lg leading-relaxed text-gray-600 dark:text-gray-400">{t("home.intro")}</p>
        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/shift-your-vote">{t("home.shift")}</Button>
          <Button to="/ideas" variant="secondary">{t("home.ideas")}</Button>
        </div>
      </section>

      <section className="mx-auto mb-14 max-w-2xl">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-gray-100">{t("home.why")}</h2>
        {t("home.whyBody").map((paragraph) => (
          <p key={paragraph} className="mb-4 leading-relaxed text-gray-600 dark:text-gray-400">{paragraph}</p>
        ))}
      </section>

      <section id="plan" className="mb-14 scroll-mt-6">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-gray-100">{t("home.planTitle")}</h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t("home.plan").map((step, i) => <Step key={step.title} number={i + 1} step={step} />)}
        </ol>
      </section>

      {!currentUser && (
        <div className="mb-16">
          <CalloutSection title={t("home.joinTitle")} description={t("home.joinBody")}>
            <Button to="/sign-up">{t("home.join")}</Button>
          </CalloutSection>
        </div>
      )}
    </div>
  );
}
