import { useForm, usePage } from "@inertiajs/react";
import { ChipGroup } from "../../components/Choice";
import Field from "../../components/Field";
import FileField from "../../components/FileField";
import Form from "../../components/Form";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { t } from "../../lib/i18n";

export default function NewIdea({ topics }) {
  const { currentUser } = usePage().props;
  const place = currentUser.place;
  const { data, setData, post, processing, errors } = useForm({ title: "", topic: topics[0], concern: "", solution: "", photo: null });
  const bind = (name) => ({ name, value: data[name], error: errors[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer width="form" space="none" className="flex flex-col gap-8 pt-10 pb-[88px]">
      <PageHeader back={{ to: `/places/${place.id}`, label: place.name }} title={t("ideas.newTitle", { place: place.name })} lead={t("ideas.newIntro")} />
      <Form onSubmit={() => post("/ideas")} submit={t("ideas.post")} processing={processing} errors={errors} size="l" cancel={`/places/${place.id}`} spaced>
        <Field label={t("ideas.fieldTitle")} placeholder={t("ideas.fieldTitleHint")} {...bind("title")} maxLength={120} required />
        <ChipGroup
          legend={t("ideas.fieldTopic")} name="topic" value={data.topic} error={errors.topic}
          options={topics.map((topic) => ({ value: topic, label: t(`topics.${topic}`) }))} onChange={(topic) => setData("topic", topic)}
        />
        <Field as="textarea" label={t("ideas.fieldConcern")} hint={t("ideas.fieldConcernHint")} {...bind("concern")} rows={5} maxLength={3000} required />
        <FileField label={t("ideas.fieldPhoto")} hint={t("work.photoHint")} error={errors.files} optional onChange={(file) => setData("photo", file)} />
        <Field as="textarea" label={t("ideas.fieldSolution")} {...bind("solution")} rows={5} maxLength={3000} optional />
      </Form>
    </PageContainer>
  );
}
