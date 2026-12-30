import { useForm } from "@inertiajs/react";
import Field, { FieldError } from "../../components/Field";
import Form from "../../components/Form";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { t } from "../../lib/i18n";

export default function NewCandidate({ place, name }) {
  const { data, setData, post, processing, errors } = useForm({ name, party: "", statement: "" });
  const bind = (field) => ({ value: data[field], error: errors[field], onChange: (e) => setData(field, e.target.value) });

  return (
    <PageContainer>
      <PageHeader title={t("candidates.applyTitle", { place: place.name })} subtitle={t("candidates.applyIntro")} />
      <Form onSubmit={() => post(`/places/${place.id}/candidates`)} submit={t("candidates.send")} processing={processing}>
        <Field label={t("candidates.name")} hint={t("candidates.nameHint")} {...bind("name")} maxLength={60} required />
        <Field label={t("candidates.party")} hint={t("candidates.partyHint")} {...bind("party")} maxLength={80} optional />
        <Field as="textarea" label={t("candidates.statement")} {...bind("statement")} rows={6} maxLength={3000} optional />
        <FieldError>{errors.base}</FieldError>
      </Form>
    </PageContainer>
  );
}
