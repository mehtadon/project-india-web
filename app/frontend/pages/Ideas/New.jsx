import { useForm, usePage } from "@inertiajs/react";
import Field from "../../components/Field";
import Form from "../../components/Form";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { t } from "../../lib/i18n";

export default function NewIdea({ topics }) {
  const { currentUser } = usePage().props;
  const { data, setData, post, processing, errors } = useForm({ title: "", topic: topics[0], concern: "", solution: "" });
  const bind = (name) => ({ value: data[name], error: errors[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer>
      <PageHeader title={t("ideas.newTitle", { place: currentUser.place.name })} subtitle={t("ideas.newIntro")} />
      <Form onSubmit={() => post("/ideas")} submit={t("ideas.post")} processing={processing}>
        <Field label={t("ideas.fieldTitle")} hint={t("ideas.fieldTitleHint")} {...bind("title")} maxLength={120} required />
        <Field as="select" label={t("ideas.fieldTopic")} {...bind("topic")}>
          {topics.map((topic) => <option key={topic} value={topic}>{t(`topics.${topic}`)}</option>)}
        </Field>
        <Field as="textarea" label={t("ideas.fieldConcern")} {...bind("concern")} rows={5} maxLength={3000} required />
        <Field as="textarea" label={t("ideas.fieldSolution")} {...bind("solution")} rows={5} maxLength={3000} optional />
      </Form>
    </PageContainer>
  );
}
