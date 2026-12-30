import { useForm } from "@inertiajs/react";
import { Checkbox, ChoiceGroup } from "../components/Choice";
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
  const bind = (name) => ({ name, value: data[name], error: errors[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer width="form" className="flex flex-col gap-10">
      <PageHeader back={{ to: "/shift-your-vote", label: t("nav.shift") }} title={t("help.title")} lead={t("help.intro")} />
      <Form onSubmit={() => post("/get-help")} submit={t("help.submit")} processing={processing} errors={errors} size="l">
        <Field label={t("help.name")} {...bind("name")} autoComplete="name" maxLength={60} required />
        <Field label={t("help.contact")} {...bind("contact")} autoComplete="email" maxLength={120} required />
        <Field label={t("help.location")} {...bind("location")} maxLength={120} required />
        <ChoiceGroup
          legend={t("help.topic")} name="topic" value={data.topic} error={errors.topic}
          options={topics.map((topic) => ({ value: topic, label: t(`help.topics.${topic}`) }))}
          onChange={(topic) => setData("topic", topic)}
        />
        <Field as="textarea" label={t("help.message")} {...bind("message")} rows={4} maxLength={2000} optional />
        <Notice tone="caution" icon="shield">{t("help.warning")}</Notice>
        <div className="flex flex-col gap-2">
          <Checkbox checked={data.consent} onChange={(e) => setData("consent", e.target.checked)} required>{t("help.consent")}</Checkbox>
          <FieldError>{errors.consented_at}</FieldError>
        </div>
      </Form>
    </PageContainer>
  );
}
