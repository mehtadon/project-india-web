import { usePage } from "@inertiajs/react";
import Actions from "../../components/Actions";
import Button from "../../components/Button";
import EventList from "../../components/EventList";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import Pager from "../../components/Pager";
import PlaceTabs from "../../components/PlaceTabs";
import Section from "../../components/Section";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

export default function EventsIndex({ place, events, pages, finished }) {
  const { currentUser } = usePage().props;
  const canOrganise = currentUser && (!place || currentUser.place.id === place.id);

  return (
    <PageContainer>
      <PageHeader title={place ? t("events.titleIn", { place: place.name }) : t("events.title")} subtitle={place ? place.parentName : t("events.intro")} />
      {place && <PlaceTabs place={place} current="events" />}
      {canOrganise && <Actions><Button to="/events/new">{t("events.organise")}</Button></Actions>}
      {!currentUser && <Actions><Button to="/sign-up">{t("home.join")}</Button></Actions>}
      <Section title={t("events.upcoming")}>
        {events.length === 0 ? <Text tone="muted">{t("events.none")}</Text> : <EventList events={events} showPlace={!place} />}
        <Pager pages={pages} path={place ? `/places/${place.id}/events` : "/events"} />
      </Section>
      {finished.length > 0 && <Section title={t("events.finished")}><EventList events={finished} /></Section>}
    </PageContainer>
  );
}
