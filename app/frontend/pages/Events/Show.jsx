import { router, usePage } from "@inertiajs/react";
import Actions from "../../components/Actions";
import BulletList from "../../components/BulletList";
import Button from "../../components/Button";
import { volunteersText } from "../../components/EventList";
import Facts from "../../components/Facts";
import Notice from "../../components/Notice";
import PageContainer from "../../components/PageContainer";
import PageHeader from "../../components/PageHeader";
import { PostActions } from "../../components/Post";
import Section from "../../components/Section";
import ShareButton from "../../components/ShareButton";
import Text from "../../components/Text";
import TextButton from "../../components/TextButton";
import TextLink from "../../components/TextLink";
import { formatDateTime, formatTime, t } from "../../lib/i18n";

function endText(event) {
  const sameDay = formatDateTime(event.startsAt).split(",").slice(0, -1).join() === formatDateTime(event.endsAt).split(",").slice(0, -1).join();
  return sameDay ? formatTime(event.endsAt) : formatDateTime(event.endsAt);
}

function SignupButton({ event, signedUp }) {
  const { currentUser } = usePage().props;
  const url = `/events/${event.id}/signup`;
  if (event.status !== "approved" || event.over) return null;
  if (!currentUser) return <Button to="/sign-in">{t("events.signIn")}</Button>;
  if (signedUp) return <Button variant="secondary" onClick={() => router.delete(url, { preserveScroll: true })}>{t("events.leave")}</Button>;
  if (event.full) return <Text>{t("events.full")}</Text>;
  return <Button onClick={() => router.post(url, {}, { preserveScroll: true })}>{t("events.join")}</Button>;
}

export default function EventShow({ event, demand, signedUp, canCancel, volunteers }) {
  const facts = [
    [t("events.when"), t("events.fromTo", { start: formatDateTime(event.startsAt), end: endText(event) })],
    [t("events.where"), event.location],
    [t("events.organiser"), event.organiser],
    [t("events.volunteersTitle"), volunteersText(event)],
  ];

  return (
    <PageContainer>
      <PageHeader back={{ to: `/places/${event.place.id}/events`, label: t("events.titleIn", { place: event.place.fullName }) }} title={event.title} />
      {event.status !== "approved" && <Notice>{t(`events.status.${event.status}`)}</Notice>}
      {event.status === "approved" && event.over && <Notice>{t("events.over")}</Notice>}
      <Facts items={facts} />
      <Text written>{event.description}</Text>
      {demand && <Text className="mt-6">{t("events.helpsWith")} <TextLink to={`/demands/${demand.id}`}>{demand.title}</TextLink></Text>}

      <Actions className="mt-8">
        <SignupButton event={event} signedUp={signedUp} />
        {event.status === "approved" && <ShareButton title={event.title} />}
        <PostActions item={event} type="event" />
      </Actions>

      {volunteers && (
        <Section divided title={t("events.volunteersTitle")} intro={t("events.onlyYouSee")}>
          {volunteers.length === 0 ? <Text tone="muted">{t("events.noVolunteers")}</Text>
            : <BulletList items={volunteers} />}
          {canCancel && event.status !== "cancelled" && !event.over && (
            <Actions className="mt-5"><TextButton onClick={() => window.confirm(t("events.confirmCancel")) && router.post(`/events/${event.id}/cancellation`)}>{t("events.cancel")}</TextButton></Actions>
          )}
        </Section>
      )}
    </PageContainer>
  );
}
