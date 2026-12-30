import { useState } from "react";
import { router, useForm } from "@inertiajs/react";
import Actions from "../components/Actions";
import Button from "../components/Button";
import Card from "../components/Card";
import CardSection from "../components/CardSection";
import Field from "../components/Field";
import Form from "../components/Form";
import ModerationSections from "../components/ModerationSections";
import PageContainer from "../components/PageContainer";
import PageHeader from "../components/PageHeader";
import Text from "../components/Text";
import TextButton from "../components/TextButton";
import TextLink from "../components/TextLink";
import { formatDate, t } from "../lib/i18n";

const stay = { preserveScroll: true };

function PlaceCard({ place }) {
  const [name, setName] = useState(place.name);
  const [target, setTarget] = useState("");

  return (
    <Card>
      <Text tone="muted" size="small">{t("admin.inside", { place: place.fullName })} · {t("admin.people", { count: place.peopleCount })}</Text>
      <div className="flex gap-3">
        <Field className="min-w-0 flex-1" hideLabel label={t(`place.${place.kind}`)} value={name} onChange={(e) => setName(e.target.value)} />
        <Button onClick={() => router.patch(`/admin/places/${place.id}`, { name }, stay)}>{t("admin.approve")}</Button>
      </div>
      {place.mergeOptions.length > 0 && (
        <div className="flex gap-3">
          <Field as="select" className="min-w-0 flex-1" hideLabel label={t("admin.mergeInto")} value={target} onChange={(e) => setTarget(e.target.value)}>
            <option value="">{t("admin.mergeInto")}</option>
            {place.mergeOptions.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}
          </Field>
          <Button variant="secondary" onClick={() => target && router.post(`/admin/places/${place.id}/merge`, { target_id: target }, stay)}>{t("admin.merge")}</Button>
        </div>
      )}
    </Card>
  );
}

function HelpRequestCard({ request }) {
  const url = `/admin/help_requests/${request.id}`;
  return (
    <Card>
      <Text tone="strong"><strong>{request.name}</strong> · {request.contact}</Text>
      <Text tone="muted" size="small">{t(`help.topics.${request.topic}`)} · {request.location} · {formatDate(request.createdAt)}</Text>
      {request.message && <Text written>{request.message}</Text>}
      <Actions>
        <Field as="select" className="w-40" hideLabel label={t("admin.help")} value={request.status} onChange={(e) => router.patch(url, { status: e.target.value }, stay)}>
          {Object.entries(t("admin.status")).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Field>
        <TextButton onClick={() => window.confirm(t("admin.confirmDelete")) && router.delete(url, stay)}>{t("common.delete")}</TextButton>
      </Actions>
    </Card>
  );
}

function AddCoordinator() {
  const { data, setData, post, processing, reset } = useForm({ email_address: "" });
  return (
    <Form onSubmit={() => post("/admin/coordinators", { ...stay, onSuccess: () => reset() })} submit={t("admin.addCoordinator")} processing={processing} variant="secondary" width="narrow">
      <Field type="email" label={t("admin.coordinatorEmail")} hint={t("admin.coordinatorHint")} required value={data.email_address} onChange={(e) => setData("email_address", e.target.value)} />
    </Form>
  );
}

export default function Admin({ counts, places, reported, hidden, helpRequests, waiting, coordinators }) {
  return (
    <PageContainer>
      <PageHeader title={t("admin.title")} subtitle={t("admin.counts", counts)} />

      <CardSection title={t("admin.help")} empty={t("admin.noHelp")} items={helpRequests}>
        {(request) => <HelpRequestCard key={request.id} request={request} />}
      </CardSection>

      <CardSection title={t("admin.waiting")} empty={t("admin.noWaiting")} items={waiting}>
        {(place) => (
          <Card key={place.id} to={`/places/${place.id}/manage`} title={place.fullName}>
            <Text tone="muted" size="small">{[place.candidatesCount && t("admin.candidates", { count: place.candidatesCount }), place.eventsCount && t("admin.events", { count: place.eventsCount })].filter(Boolean).join(" · ")}</Text>
          </Card>
        )}
      </CardSection>

      <CardSection title={t("admin.places")} empty={t("admin.noPlaces")} items={places}>
        {(place) => <PlaceCard key={place.id} place={place} />}
      </CardSection>

      <CardSection title={t("admin.coordinators")} empty={t("admin.noCoordinators")} items={coordinators} footer={<AddCoordinator />}>
        {(person) => (
          <Card key={person.id}>
            <Text tone="strong"><strong>{person.name}</strong> · <TextLink to={`/places/${person.place.id}/manage`}>{person.place.fullName}</TextLink></Text>
            <TextButton onClick={() => window.confirm(t("admin.confirmCoordinator", { name: person.name })) && router.delete(`/admin/coordinators/${person.id}`, stay)}>{t("admin.removeCoordinator")}</TextButton>
          </Card>
        )}
      </CardSection>

      <ModerationSections reported={reported} hidden={hidden} />
    </PageContainer>
  );
}
