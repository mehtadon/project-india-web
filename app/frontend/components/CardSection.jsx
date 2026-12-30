import Section from "./Section";
import Text from "./Text";

// A titled list of cards, or `empty` when there's nothing in it. `footer` goes under the list.
export default function CardSection({ title, empty, items, footer, children }) {
  return (
    <Section title={title}>
      {items.length === 0 ? <Text tone="muted">{empty}</Text> : <ul className="space-y-3">{items.map(children)}</ul>}
      {footer && <div className="mt-5">{footer}</div>}
    </Section>
  );
}
