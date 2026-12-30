import Icon from "./Icon";

const tones = {
  info: ["bg-subtle border-line", "text-fg-2", "info"],
  ink: ["bg-ink-soft border-ink-line", "text-ink-text", "check"],
  caution: ["bg-caution-soft border-caution-line", "text-caution", "alert"],
  danger: ["bg-danger-soft border-danger-line", "text-danger", "alert"],
};

// Something the reader should know, right where they need it.
// `tone`: info, ink (about the reader, or waiting on them), caution (being checked, or take care) or danger (errors).
// The icon and the words carry the meaning; the tint only supports it.
export default function Notice({ tone = "info", icon, role, className = "", children }) {
  const [box, iconColor, defaultIcon] = tones[tone];
  return (
    <div role={role} className={`flex items-start gap-3 rounded-md border px-4 py-3.5 type-small text-fg ${box} ${className}`}>
      <Icon name={icon || defaultIcon} className={`mt-0.5 ${iconColor}`} />
      <div className="min-w-0 flex-1 break-words">{children}</div>
    </div>
  );
}
