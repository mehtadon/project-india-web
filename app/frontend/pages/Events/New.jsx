import { useForm, usePage } from "@inertiajs/react";
import Crumbs from "../../components/Crumbs";
import DateTimeField from "../../components/DateTimeField";
import Field from "../../components/Field";
import Form from "../../components/Form";
import Heading from "../../components/Heading";
import PageContainer from "../../components/PageContainer";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

export default function NewEvent({ demands, demandId }) {
  const { currentUser } = usePage().props;
  const place = currentUser.place;
  const { data, setData, post, processing, errors } = useForm({
    title: "", description: "", organiser: currentUser.name, location: "", starts_at: "", ends_at: "", capacity: "", manifesto_item_id: demandId || "",
  });
  const bind = (name) => ({ name, value: data[name], error: errors[name], onChange: (e) => setData(name, e.target.value) });
  const when = (name, legend) => (
    <DateTimeField
      legend={legend} dateLabel={t("events.dateOf", { when: legend })} timeLabel={t("events.timeOf", { when: legend })} required
      value={data[name]} error={errors[name]} min={name === "ends_at" ? data.starts_at : undefined} onChange={(value) => setData(name, value)}
    />
  );

  return (
    <PageContainer width="form" space="none" className="flex flex-col gap-8 pt-7 pb-12 lg:pb-16">
      <Crumbs label={t("common.where")} items={[{ to: `/places/${place.id}`, label: place.name }, { to: `/places/${place.id}/events`, label: t("tabs.events") }]} />
      <header className="flex flex-col gap-3">
        <Heading level={1}>{t("events.newTitle", { place: place.name })}</Heading>
        <Text size="lead" tone="soft">{t("events.newIntro")}</Text>
      </header>
      <Form onSubmit={() => post("/events")} submit={t("events.send")} processing={processing} errors={errors} size="l" cancel={`/places/${place.id}/events`}>
        <Field label={t("events.fieldTitle")} hint={t("events.fieldTitleHint")} {...bind("title")} maxLength={120} required />
        <Field as="textarea" label={t("events.fieldDescription")} hint={t("events.fieldDescriptionHint")} {...bind("description")} rows={5} maxLength={3000} required />
        <Field label={t("events.fieldOrganiser")} hint={t("events.fieldOrganiserHint")} {...bind("organiser")} maxLength={100} required />
        <Field label={t("events.fieldLocation")} hint={t("events.fieldLocationHint")} icon="pin" {...bind("location")} maxLength={200} required />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {when("starts_at", t("events.fieldStart"))}
          {when("ends_at", t("events.fieldEnd"))}
        </div>
        <Field type="number" min={1} max={10000} label={t("events.fieldCapacity")} {...bind("capacity")} optional className="max-w-[240px]" />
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
