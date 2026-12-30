import { useForm } from "@inertiajs/react";
import Crumbs from "../../components/Crumbs";
import Field, { FieldError } from "../../components/Field";
import Form from "../../components/Form";
import Heading from "../../components/Heading";
import PageContainer from "../../components/PageContainer";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

export default function NewCandidate({ place, name }) {
  const { data, setData, post, processing, errors } = useForm({ name, party: "", statement: "" });
  const bind = (field) => ({ name: field, value: data[field], error: errors[field], onChange: (e) => setData(field, e.target.value) });

  return (
    <PageContainer width="form" space="none" className="flex flex-col gap-10 pt-8 pb-16 lg:pb-20">
      <header className="flex flex-col gap-4">
        <Crumbs label={t("common.where")} items={[{ to: `/places/${place.id}`, label: place.name }, { to: `/places/${place.id}/candidates`, label: t("tabs.candidates") }]} />
        <Heading level={1}>{t("candidates.applyTitle", { place: place.name })}</Heading>
        <Text size="lead" tone="soft">{t("candidates.applyIntro")}</Text>
      </header>
      <Form onSubmit={() => post(`/places/${place.id}/candidates`)} submit={t("candidates.send")} processing={processing} errors={errors} size="l" cancel={`/places/${place.id}/candidates`}>
        <Field label={t("candidates.name")} hint={t("candidates.nameHint")} {...bind("name")} autoComplete="name" maxLength={60} required />
        <Field label={t("candidates.party")} hint={t("candidates.partyHint")} {...bind("party")} maxLength={80} optional />
        <Field as="textarea" label={t("candidates.statement")} {...bind("statement")} rows={7} maxLength={3000} optional />
        <FieldError>{errors.base}</FieldError>
      </Form>
    </PageContainer>
  );
}
