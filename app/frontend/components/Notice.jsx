import Card from "./Card";
import Text from "./Text";

// A quiet box for something the reader should know.
export default function Notice({ children }) {
  return <Card as="div" quiet className="mb-6"><Text as="div" size="small">{children}</Text></Card>;
}
