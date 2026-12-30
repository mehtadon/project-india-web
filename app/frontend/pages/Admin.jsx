import { useState } from "react";
import { router, useForm } from "@inertiajs/react";
import Avatar from "../components/Avatar";
import Badge from "../components/Badge";
import Button from "../components/Button";
import ConfirmButton from "../components/Confirm";
import EmptyState from "../components/EmptyState";
import Field from "../components/Field";
import Heading from "../components/Heading";
import InlineField from "../components/InlineField";
import List, { Row } from "../components/List";
import ModerationSections from "../components/ModerationSections";
import PageContainer from "../components/PageContainer";
import Section from "../components/Section";
import SideIndex from "../components/SideIndex";
import Table from "../components/Table";
import Text from "../components/Text";
import TextLink from "../components/TextLink";
import { formatDate, t } from "../lib/i18n";

const stay = { preserveScroll: true };

// New places: each name can be corrected before approving, or the place merged into the one it repeats.
function NewPlaces({ places }) {
  const [names, setNames] = useState({});
  const [targets, setTargets] = useState({});
  const rows = places.map((place) => {
    const name = names[place.id] ?? place.name;
    const target = targets[place.id] || "";
    return {
      key: place.id,
      cells: [
        <Field key="name" hideLabel label={t(`place.${place.kind}`)} value={name} maxLength={100} onChange={(e) => setNames({ ...names, [place.id]: e.target.value })} className="min-w-40" />,
        <Text key="inside" as="span" tone="soft">{t("admin.inside", { place: place.parentName || place.fullName })}</Text>,
        <Text key="people" as="span" tone="soft" className="whitespace-nowrap">{t("admin.people", { count: place.peopleCount })}</Text>,
        place.mergeOptions.length > 0 ? (
          <div key="merge" className="flex items-start gap-2">
            <Field as="select" hideLabel label={t("admin.mergeInto")} value={target} onChange={(e) => setTargets({ ...targets, [place.id]: e.target.value })} className="w-[200px]">
              <option value="">{t("place.choose")}</option>
              {place.mergeOptions.map((option) => <option key={option.id} value={option.id}>{option.name}</option>)}
            </Field>
            <Button variant={target ? "secondary" : "quiet"} size="s" disabled={!target} className="mt-1" onClick={() => router.post(`/admin/places/${place.id}/merge`, { target_id: target }, stay)}>{t("admin.merge")}</Button>
          </div>
        ) : <Text key="merge" as="span" tone="muted">–</Text>,
        <Button key="approve" variant="secondary" size="s" className="mt-1" onClick={() => router.patch(`/admin/places/${place.id}`, { name }, stay)}>{t("admin.approve")}</Button>,
      ],
    };
  });
  return (
    <Section id="places" title={t("admin.places")}>
      {places.length === 0 ? <EmptyState>{t("admin.noPlaces")}</EmptyState>
        : <Table label={t("admin.places")} headings={[t("admin.place"), t("admin.insideHeading"), t("admin.peopleHeading"), t("admin.mergeInto"), ""]} rows={rows} />}
    </Section>
  );
}

function HelpRequests({ requests }) {
  const rows = requests.map((request) => {
    const url = `/admin/help_requests/${request.id}`;
    return {
      key: request.id,
      cells: [
        <span key="name" className="flex flex-col"><Text as="span" strong className="whitespace-nowrap">{request.name}</Text><Text as="span" size="caption" tone="muted">{formatDate(request.createdAt)}</Text></span>,
        <Text key="contact" as="span" tone="soft" className="whitespace-nowrap">{request.contact}</Text>,
        <Text key="area" as="span" tone="soft" className="block min-w-32">{request.location}</Text>,
        <Badge key="topic">{t(`help.topics.${request.topic}`)}</Badge>,
        <Text key="message" as="span" tone="soft" written className="block min-w-[200px] max-w-[260px]">{request.message}</Text>,
        <Field key="status" as="select" hideLabel label={t("admin.statusLabel")} value={request.status} onChange={(e) => router.patch(url, { status: e.target.value }, stay)} className="w-[150px]">
          {Object.entries(t("admin.status")).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </Field>,
        <ConfirmButton key="delete" variant="dangerQuiet" size="s" icon="trash" label={t("admin.deleteRequest")} question={t("admin.confirmDelete")} confirm={t("common.delete")} onConfirm={() => router.delete(url, stay)} />,
      ],
    };
  });
  return (
    <Section id="help" title={t("admin.help")}>
      {requests.length === 0 ? <EmptyState>{t("admin.noHelp")}</EmptyState>
        : <Table label={t("admin.help")} headings={[t("admin.helpHeadings.name"), t("admin.helpHeadings.contact"), t("admin.area"), t("admin.helpHeadings.topic"), t("admin.helpHeadings.message"), t("admin.statusLabel"), ""]} rows={rows} />}
    </Section>
  );
}

function Coordinators({ coordinators }) {
  const add = useForm({ email_address: "" });
  return (
    <Section id="coordinators" title={t("admin.coordinators")}>
      {coordinators.length === 0 ? <EmptyState>{t("admin.noCoordinators")}</EmptyState> : (
        <List>
          {coordinators.map((person) => (
            <Row
              key={person.id} tight start={<Avatar name={person.name} size="m" />}
              end={(
                <ConfirmButton variant="dangerQuiet" size="s" question={t("admin.confirmCoordinator", { name: person.name })} confirm={t("admin.removeCoordinator")} onConfirm={() => router.delete(`/admin/coordinators/${person.id}`, stay)}>
                  {t("admin.removeCoordinator")}
                </ConfirmButton>
              )}
            >
              <Text as="span" strong>{person.name}</Text>
              <TextLink to={`/places/${person.place.id}/manage`} quiet small>{person.place.fullName}</TextLink>
            </Row>
          ))}
        </List>
      )}
      <InlineField
        label={t("admin.coordinatorEmail")} hint={t("admin.coordinatorHint")} button={t("admin.addCoordinator")} processing={add.processing} error={add.errors.email_address}
        type="email" required value={add.data.email_address} onChange={(e) => add.setData("email_address", e.target.value)} className="max-w-[560px]"
        onSubmit={() => add.post("/admin/coordinators", { ...stay, onSuccess: () => add.reset() })}
      />
    </Section>
  );
}

export default function Admin({ counts, places, reported, hidden, helpRequests, waiting, coordinators }) {
  const parts = [
    { id: "places", label: t("admin.places"), count: places.length },
    { id: "reported", label: t("admin.reported"), count: reported.length },
    ...(hidden.length > 0 ? [{ id: "hidden", label: t("admin.hidden") }] : []),
    { id: "help", label: t("admin.help"), count: helpRequests.filter((request) => request.status === "open").length },
    { id: "waiting", label: t("admin.waiting"), count: waiting.length },
    { id: "coordinators", label: t("admin.coordinators") },
  ];

  return (
    <>
      <PageContainer space="s" className="flex flex-col gap-2">
        <Heading level={1}>{t("admin.title")}</Heading>
        <Text size="lead" tone="soft">{t("admin.counts", counts)}</Text>
      </PageContainer>
      <PageContainer space="none" className="pb-20">
        <SideIndex label={t("privacy.onThisPage")} items={parts}>
          <div className="flex flex-col gap-16">
            <NewPlaces places={places} />
            <ModerationSections reported={reported} hidden={hidden} />
            <HelpRequests requests={helpRequests} />
            <Section id="waiting" title={t("admin.waiting")}>
              {waiting.length === 0 ? <EmptyState>{t("admin.noWaiting")}</EmptyState> : (
                <List>
                  {waiting.map((place) => (
                    <Row key={place.id} end={<Button to={`/places/${place.id}/manage`} variant="secondary" size="s">{t("admin.open")}</Button>}>
                      <Text as="span" strong>{place.fullName}</Text>
                      <Text as="span" size="small" tone="muted">
                        {[place.candidatesCount > 0 && t("admin.candidates", { count: place.candidatesCount }), place.eventsCount > 0 && t("admin.events", { count: place.eventsCount })].filter(Boolean).join(" · ")}
                      </Text>
                    </Row>
                  ))}
                </List>
              )}
            </Section>
            <Coordinators coordinators={coordinators} />
          </div>
        </SideIndex>
      </PageContainer>
    </>
  );
}
