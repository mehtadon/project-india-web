import { Link, router, usePage } from "@inertiajs/react";
import Button from "./Button";
import Count from "./Count";
import Badge from "./Badge";
import Card, { CardLink } from "./Card";
import Icon from "./Icon";
import Meter from "./Meter";
import { eventDay, eventTime, t } from "../lib/i18n";

export function volunteersText(event) {
  return event.capacity ? t("events.volunteersOf", { count: event.volunteersCount, capacity: event.capacity }) : t("events.volunteers", { count: event.volunteersCount });
}

// The month and day of an event in a small box. `faded` is for events that are over, `large` for an event's own page.
export function DateBlock({ date, faded = false, large = false }) {
  const [month, day] = eventDay(date);
  return (
    <p className={`flex shrink-0 flex-col items-center rounded-md border border-line bg-page pt-2 pb-1.5 ${large ? "w-[72px]" : "w-[60px]"} ${faded ? "opacity-75" : ""}`}>
      <span className={`text-xs leading-4 font-semibold tracking-[0.08em] uppercase ${faded ? "text-fg-3" : "text-ink-text"}`}>{month}</span>
      <span className={`font-display font-bold tabular-nums ${large ? "text-[32px] leading-9" : "text-[26px] leading-[30px]"} ${faded ? "text-fg-2" : ""}`}>{day}</span>
    </p>
  );
}

// How many have volunteered, with a bar when there's a limit.
export function Volunteers({ event }) {
  const left = event.capacity && Math.max(event.capacity - event.volunteersCount, 0);
  return (
    <div className="flex flex-col gap-2">
      <p className="flex flex-wrap justify-between gap-x-3 type-small">
        <span className="font-semibold">{volunteersText(event)}</span>
        {event.capacity > 0 && <span className="text-fg-3">{left > 0 ? t("events.placesLeft", { count: left }) : t("events.full")}</span>}
      </p>
      {event.capacity > 0 && <Meter value={event.volunteersCount} max={event.capacity} size="s" />}
    </div>
  );
}

function EventCard({ event, showPlace }) {
  return (
    <Card as="article" to={`/events/${event.id}`} className="flex flex-col gap-5">
      <div className="flex items-start gap-4">
        <DateBlock date={event.startsAt} />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h3 className="type-h4"><CardLink to={`/events/${event.id}`}>{event.title}</CardLink></h3>
          <p className="type-small text-fg-2">{eventTime(event.startsAt, event.endsAt)}</p>
        </div>
      </div>
      <ul className="flex flex-col gap-2 type-small text-fg-2">
        <li className="flex items-start gap-2">
          <Icon name="pin" size="s" className="mt-1" />
          <span className="min-w-0 break-words">{showPlace ? `${event.location} · ${event.place.fullName}` : event.location}</span>
        </li>
        <li className="flex items-start gap-2"><Icon name="users" size="s" className="mt-1" /><span className="min-w-0 break-words">{t("events.organisedBy", { name: event.organiser })}</span></li>
      </ul>
      <div className="mt-auto"><Volunteers event={event} /></div>
    </Card>
  );
}

// Events coming up, as cards. `showPlace` names the area, for lists from many areas.
export default function EventList({ events, showPlace = false }) {
  return (
    <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => <li key={event.id} className="flex flex-col [&>*]:flex-1"><EventCard event={event} showPlace={showPlace} /></li>)}
    </ul>
  );
}

// How many have volunteered for an event, and the reader's own place in it.
// `signedUp` says whether the reader has volunteered. `children` go at the bottom, such as Share and Report.
export function VolunteerPanel({ event, signedUp, children }) {
  const { currentUser } = usePage().props;
  const url = `/events/${event.id}/signup`;
  const open = event.status === "approved" && !event.over;
  const left = event.capacity && Math.max(event.capacity - event.volunteersCount, 0);

  let action = null;
  if (open && !currentUser) action = <Button to="/sign-in" size="l" block>{t("events.signIn")}</Button>;
  else if (open && signedUp) action = <Button variant="secondary" size="l" block onClick={() => router.delete(url, { preserveScroll: true })}>{t("events.leave")}</Button>;
  else if (open && event.full) action = <p className="type-small font-semibold">{t("events.full")}</p>;
  else if (open) action = <Button size="l" block icon="check" onClick={() => router.post(url, {}, { preserveScroll: true })}>{t("events.join")}</Button>;

  return (
    <div className="flex flex-col gap-4 rounded-lg border border-line bg-page p-5">
      <div className="flex flex-col gap-2">
        <p className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span className="inline-flex items-baseline gap-1.5">
            <Count>{event.volunteersCount}</Count>
            <span className="type-small font-medium text-fg-2">{event.capacity ? t("events.ofVolunteers", { capacity: event.capacity }) : t("events.volunteersWord", { count: event.volunteersCount })}</span>
          </span>
          {event.capacity > 0 && <span className="type-small text-fg-3">{left > 0 ? t("events.placesLeft", { count: left }) : t("events.full")}</span>}
        </p>
        {event.capacity > 0 && <Meter value={event.volunteersCount} max={event.capacity} />}
      </div>
      {signedUp && open && <p className="flex items-center gap-2 type-small font-semibold text-ink-text"><Icon name="check-circle" size="s" />{t("events.youreIn")}</p>}
      {action}
      {open && <p className="type-small text-fg-3">{t("events.yourNameNote")}</p>}
      {children && <><hr className="h-px border-0 bg-line" /><div className="-ml-3.5 flex flex-wrap gap-1">{children}</div></>}
    </div>
  );
}

// A small card for an event, beside what it helps with.
export function EventLink({ event }) {
  return (
    <Card to={`/events/${event.id}`} className="flex items-start gap-4 p-4!">
      <DateBlock date={event.startsAt} />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <h3 className="type-h4"><CardLink to={`/events/${event.id}`}>{event.title}</CardLink></h3>
        <p className="type-small text-fg-2">{eventTime(event.startsAt, event.endsAt)}</p>
        <p className="type-small text-fg-3">{volunteersText(event)}</p>
      </div>
    </Card>
  );
}

// Events that are over, as quiet rows.
export function FinishedEvents({ events }) {
  return (
    <ul>
      {events.map((event) => (
        <li key={event.id} className="flex items-center gap-4 border-t border-line py-4 last:border-b">
          <DateBlock date={event.startsAt} faded />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h3 className="type-h4"><Link href={`/events/${event.id}`} className="text-fg-2 no-underline hover:underline hover:underline-offset-3">{event.title}</Link></h3>
            <p className="type-small text-fg-3">{t("events.volunteers", { count: event.volunteersCount })}</p>
          </div>
          <Badge tone="line" className="max-sm:hidden">{t("events.finished")}</Badge>
        </li>
      ))}
    </ul>
  );
}
