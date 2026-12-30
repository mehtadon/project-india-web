const sizes = { xl: "text-[56px] leading-[56px]", l: "text-[32px] leading-9", m: "text-2xl leading-7", s: "text-lg leading-[22px]" };
const tones = { body: "text-fg", soft: "text-fg-2", muted: "text-fg-3", ink: "text-ink-text", off: "text-fg-off" };

// A number set large, such as a vote count or a step of a list.
export default function Count({ as: Tag = "span", size = "m", tone = "body", className = "", children, ...props }) {
  return <Tag className={`type-num ${sizes[size]} ${tones[tone]} ${className}`} {...props}>{children}</Tag>;
}
