import Text from "./Text";

// Labels with their values. `items` is a list of [label, value].
export default function Facts({ items }) {
  return (
    <dl className="mb-8 space-y-3">
      {items.map(([label, value]) => (
        <div key={label}>
          <Text as="dt" tone="muted" size="small">{label}</Text>
          <Text as="dd" tone="strong">{value}</Text>
        </div>
      ))}
    </dl>
  );
}
