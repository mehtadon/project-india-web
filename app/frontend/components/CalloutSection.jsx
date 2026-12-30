import Actions from "./Actions";
import Card from "./Card";
import Heading from "./Heading";
import Text from "./Text";

// Asks the reader to do something. The children are its buttons, and `note` goes under them.
export default function CalloutSection({ title, description, note, children }) {
  return (
    <Card as="section" quiet className="mt-10">
      <div className="py-4 text-center">
        <Heading>{title}</Heading>
        <Text tone="muted" className="mt-2 mb-5">{description}</Text>
        <Actions center>{children}</Actions>
        {note && <Text tone="muted" size="small" className="mt-4">{note}</Text>}
      </div>
    </Card>
  );
}
