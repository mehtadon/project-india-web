import Text from "./Text";

export default function Checkbox({ children, ...props }) {
  return (
    <Text as="label" tone="strong" className="flex items-start gap-3 py-2">
      <input type="checkbox" className="mt-0.5 size-5 shrink-0 accent-gray-900 dark:accent-gray-100" {...props} />
      <span className="min-w-0">{children}</span>
    </Text>
  );
}
