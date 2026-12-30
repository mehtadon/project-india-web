import { usePage } from "@inertiajs/react";
import AreaHeader from "../../components/AreaHeader";
import Button from "../../components/Button";
import EmptyState from "../../components/EmptyState";
import EventList, { FinishedEvents } from "../../components/EventList";
import Heading from "../../components/Heading";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import Pager from "../../components/Pager";
import Text from "../../components/Text";
import { t } from "../../lib/i18n";

export default function EventsIndex({ place, events, pages, finished }) {
  const { currentUser } = usePage().props;
  const canOrganise = currentUser && (!place || currentUser.place.id === place.id);
  const action = canOrganise ? <Button to="/events/new" icon="plus">{t("events.organise")}</Button>
    : !currentUser && <Button to="/sign-up" variant="secondary">{t("home.join")}</Button>;

  return (
    <>
      {place ? <AreaHeader place={place} current="events" /> : (
        <PageContainer space="none" className="pt-12">
          <PageHeader size="display" title={t("events.title")} lead={t("events.intro")} action={action} />
        </PageContainer>
      )}
      <PageContainer space="s" className="flex flex-col gap-10 pb-16 lg:pb-20">
        {place && (
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex max-w-[640px] flex-col gap-2">
              <Heading level={2}>{t("events.titleIn", { place: place.name })}</Heading>
              <Text tone="soft">{t("events.intro")}</Text>
            </div>
            {action}
          </div>
        )}
        <section aria-labelledby="coming-up" className="flex flex-col gap-5">
          <Heading level={place ? 3 : 2} size="over" tone="muted" id="coming-up">{t("events.upcoming")}</Heading>
          {events.length === 0 ? <EmptyState>{t("events.none")}</EmptyState> : <EventList events={events} showPlace={!place} />}
          <Pager pages={pages} path={place ? `/places/${place.id}/events` : "/events"} />
        </section>
        {finished.length > 0 && (
          <section aria-labelledby="finished" className="flex flex-col gap-5">
            <Heading level={place ? 3 : 2} size="over" tone="muted" id="finished">{t("events.finished")}</Heading>
            <FinishedEvents events={finished} />
          </section>
        )}
      </PageContainer>
    </>
  );
}
