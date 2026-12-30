import { useForm, usePage } from "@inertiajs/react";
import Field from "../../components/Field";
import Form from "../../components/Form";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { t } from "../../lib/i18n";

export default function NewEvent({ demands, demandId }) {
  const { currentUser } = usePage().props;
  const { data, setData, post, processing, errors } = useForm({
    title: "", description: "", organiser: currentUser.name, location: "", starts_at: "", ends_at: "", capacity: "", manifesto_item_id: demandId || "",
  });
  const bind = (name) => ({ value: data[name], error: errors[name], onChange: (e) => setData(name, e.target.value) });

  return (
    <PageContainer>
      <PageHeader title={t("events.newTitle", { place: currentUser.place.name })} subtitle={t("events.newIntro")} />
      <Form onSubmit={() => post("/events")} submit={t("events.send")} processing={processing}>
        <Field label={t("events.fieldTitle")} hint={t("events.fieldTitleHint")} {...bind("title")} maxLength={120} required />
        <Field as="textarea" label={t("events.fieldDescription")} hint={t("events.fieldDescriptionHint")} {...bind("description")} rows={5} maxLength={3000} required />
        <Field label={t("events.fieldOrganiser")} hint={t("events.fieldOrganiserHint")} {...bind("organiser")} maxLength={100} required />
        <Field label={t("events.fieldLocation")} hint={t("events.fieldLocationHint")} {...bind("location")} maxLength={200} required />
        <div className="grid gap-5 sm:grid-cols-2">
          <Field type="datetime-local" label={t("events.fieldStart")} {...bind("starts_at")} required />
          <Field type="datetime-local" label={t("events.fieldEnd")} {...bind("ends_at")} min={data.starts_at || undefined} required />
        </div>
        <Field type="number" min={1} max={10000} label={t("events.fieldCapacity")} {...bind("capacity")} optional />
        {demands.length > 0 && (
          <Field as="select" label={t("events.fieldDemand")} {...bind("manifesto_item_id")} optional>
            <option value="">{t("events.noDemand")}</option>
            {demands.map((demand) => <option key={demand.id} value={demand.id}>{demand.title}</option>)}
          </Field>
        )}
      </Form>
    </PageContainer>
  );
}
