import Count from "./Count";

// A number with what it counts, such as "6 Yes".
export default function Stat({ value, label, size = "l" }) {
  return (
    <p className="flex flex-col gap-1">
      <Count size={size}>{value}</Count>
      <span className="type-small text-fg-2">{label}</span>
    </p>
  );
}
