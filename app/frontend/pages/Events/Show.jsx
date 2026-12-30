import { router } from "@inertiajs/react";
import ArrowLink from "../../components/ArrowLink";
import Avatar from "../../components/Avatar";
import Badge from "../../components/Badge";
import Card from "../../components/Card";
import ConfirmButton from "../../components/Confirm";
import Crumbs from "../../components/Crumbs";
import { DateBlock, VolunteerPanel } from "../../components/EventList";
import Facts from "../../components/Facts";
import Heading from "../../components/Heading";
import Notice from "../../components/Notice";
import PageContainer from "../../components/PageContainer";
import { PostActions } from "../../components/Post";
import Section from "../../components/Section";
import ShareButton from "../../components/ShareButton";
import { Sticky } from "../../components/Split";
import Text from "../../components/Text";
import { eventTime, t } from "../../lib/i18n";

const NOTICES = { pending: ["caution", "clock"], declined: ["danger", "x"], cancelled: ["danger", "x"] };

function Volunteers({ event, volunteers, canCancel }) {
  return (
    <Section
      id="volunteers" title={t("events.volunteersTitle")} size="sub" divided
      action={<Badge icon="lock">{t("events.private")}</Badge>}
    >
      <Text size="small" tone="soft">{t("events.onlyYouSee")}</Text>
      {volunteers.length === 0 ? <Text tone="muted">{t("events.noVolunteers")}</Text> : (
        <ul className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
          {volunteers.map((name, i) => <li key={`${name}-${i}`} className="flex items-center gap-3"><Avatar name={name} size="m" /><Text as="span">{name}</Text></li>)}
        </ul>
      )}
      {canCancel && event.status !== "cancelled" && !event.over && (
        <ConfirmButton
          variant="dangerQuiet" size="s" icon="x" className="-ml-3.5 self-start"
          question={t("events.confirmCancel")} onConfirm={() => router.post(`/events/${event.id}/cancellation`)}
        >
          {t("events.cancel")}
        </ConfirmButton>
      )}
    </Section>
  );
}

export default function EventShow({ event, demand, signedUp, canCancel, volunteers }) {
  const place = event.place;
  const notice = NOTICES[event.status];
  const facts = [
    [t("events.when"), eventTime(event.startsAt, event.endsAt, { long: true })],
    [t("events.where"), event.location],
    [t("events.organiser"), event.organiser],
  ];

  return (
    <PageContainer space="none" className="grid grid-cols-1 items-start gap-x-[72px] gap-y-8 pt-7 pb-16 lg:grid-cols-[minmax(0,1fr)_360px] lg:pb-20">
      <header className="flex flex-col gap-8 lg:col-span-2">
        <Crumbs label={t("common.where")} items={[{ to: `/places/${place.id}`, label: place.name }, { to: `/places/${place.id}/events`, label: t("tabs.events") }]} />
        <div className="flex items-start gap-5">
          <DateBlock date={event.startsAt} large />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Heading level={1}>{event.title}</Heading>
            <Text tone="soft">{eventTime(event.startsAt, event.endsAt, { long: true })}</Text>
          </div>
        </div>
        {notice && <Notice tone={notice[0]} icon={notice[1]}>{t(`events.status.${event.status}`)}</Notice>}
        {event.status === "approved" && event.over && <Notice>{t("events.over")}</Notice>}
      </header>

      <Sticky as="aside" aria-label={t("events.volunteersTitle")} className="lg:col-start-2 lg:row-start-2">
        <VolunteerPanel event={event} signedUp={signedUp}>
          {event.status === "approved" && <ShareButton title={event.title} />}
          <PostActions item={event} type="event" />
        </VolunteerPanel>
      </Sticky>

      <div className="flex min-w-0 flex-col gap-10 lg:col-start-1 lg:row-start-2">
        <Text written className="max-w-[680px]">{event.description}</Text>
        <Facts items={facts} />
        {demand && (
          <Card tone="sunk" className="flex flex-col gap-2">
            <Text size="label" tone="muted">{t("events.helpsWith")}</Text>
            <ArrowLink to={`/demands/${demand.id}`}>{demand.title}</ArrowLink>
          </Card>
        )}
        {volunteers && <Volunteers event={event} volunteers={volunteers} canCancel={canCancel} />}
      </div>
    </PageContainer>
  );
}
