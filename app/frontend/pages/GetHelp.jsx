import { useForm } from "@inertiajs/react";
import Checkbox from "../components/Checkbox";
import Field, { FieldError } from "../components/Field";
import Form from "../components/Form";
import Notice from "../components/Notice";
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
      <Form onSubmit={() => post("/get-help")} submit={t("help.submit")} processing={processing}>
        <Field label={t("help.name")} {...bind("name")} autoComplete="name" maxLength={60} required />
        <Field label={t("help.contact")} {...bind("contact")} maxLength={120} required />
        <Field label={t("help.location")} {...bind("location")} maxLength={120} required />
        <Field as="select" label={t("help.topic")} {...bind("topic")}>
          {topics.map((topic) => <option key={topic} value={topic}>{t(`help.topics.${topic}`)}</option>)}
        </Field>
        <Field as="textarea" label={t("help.message")} {...bind("message")} rows={4} maxLength={2000} optional />
        <Notice>{t("help.warning")}</Notice>
        <div>
          <Checkbox checked={data.consent} onChange={(e) => setData("consent", e.target.checked)} required>{t("help.consent")}</Checkbox>
          <FieldError>{errors.consented_at}</FieldError>
        </div>
      </Form>
    </PageContainer>
  );
}
