const tones = {
  body: "text-fg",
  soft: "text-fg-2",
  muted: "text-fg-3",
  ink: "text-ink-text",
  danger: "text-danger",
  caution: "text-caution",
};
const sizes = {
  lead: "type-lead",
  body: "type-body",
  small: "type-small",
  caption: "type-caption",
  label: "type-label",
  over: "type-over",
};

// All running text. `tone`: body (the default), soft for descriptions, muted for details such as dates.
// `size`: lead (under a page title), body, small, caption, label or over (small capitals above a title).
// `written` keeps the line breaks of text that people typed. `strong` makes it semibold.
// Use `className` only for spacing and layout.
export default function Text({ as: Tag = "p", tone = "body", size = "body", strong = false, written = false, className = "", children, ...props }) {
  return (
    <Tag className={`break-words ${tones[tone]} ${sizes[size]} ${strong ? "font-semibold" : ""} ${written ? "whitespace-pre-line" : ""} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
