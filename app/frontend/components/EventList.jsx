import Card from "./Card";
import Text from "./Text";
import { formatDateTime, t } from "../lib/i18n";

export function volunteersText(event) {
  return event.capacity ? t("events.volunteersOf", { count: event.volunteersCount, capacity: event.capacity }) : t("events.volunteers", { count: event.volunteersCount });
}

export default function EventList({ events, showPlace = false }) {
  return (
    <ul className="space-y-3">
      {events.map((event) => (
        <Card key={event.id} to={`/events/${event.id}`} title={event.title}>
          <Text size="small">{formatDateTime(event.startsAt)}</Text>
          <Text tone="muted" size="small">{[showPlace ? event.place.fullName : event.location, volunteersText(event)].join(" · ")}</Text>
        </Card>
      ))}
    </ul>
  );
}
