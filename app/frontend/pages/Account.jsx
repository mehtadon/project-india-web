import { useForm, usePage } from "@inertiajs/react";
import Disclosure from "../components/Disclosure";
import Field from "../components/Field";
import Form from "../components/Form";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import PlacePicker, { NO_PLACE } from "../components/PlacePicker";
import Section from "../components/Section";
import Text from "../components/Text";
import { t } from "../lib/i18n";

export default function Account({ email }) {
  const { currentUser } = usePage().props;
  const profile = useForm({ name: currentUser.name });
  const move = useForm({ ...NO_PLACE });
  const removal = useForm({ password: "" });

  return (
    <PageContainer>
      <PageHeader title={t("account.title")} subtitle={email} />
      <Form onSubmit={() => profile.patch("/account")} submit={t("common.save")} processing={profile.processing} variant="secondary" width="narrow">
        <Field label={t("auth.name")} hint={t("auth.nameHint")} error={profile.errors.name} maxLength={60} required value={profile.data.name} onChange={(e) => profile.setData("name", e.target.value)} />
      </Form>

      <Section title={t("account.area")}>
        <Text tone="strong">{currentUser.place.fullName}</Text>
        <Disclosure label={t("account.move")}>
          <Form onSubmit={() => move.patch("/account")} submit={t("account.moveSave")} processing={move.processing} width="narrow">
            <Text tone="muted">{t("account.moveNote")}</Text>
            <PlacePicker value={move.data} onChange={(changes) => move.setData((current) => ({ ...current, ...changes }))} error={move.errors.place} />
          </Form>
        </Disclosure>
      </Section>

      <Section title={t("account.deleteTitle")} intro={t("account.deleteBody")}>
        <Form
          onSubmit={() => window.confirm(t("account.confirmDelete")) && removal.delete("/account")}
          submit={t("account.deleteButton")} processing={removal.processing} variant="secondary" width="narrow"
        >
          <Field label={t("auth.password")} error={removal.errors.password} type="password" autoComplete="current-password" required value={removal.data.password} onChange={(e) => removal.setData("password", e.target.value)} />
        </Form>
      </Section>
    </PageContainer>
  );
}
