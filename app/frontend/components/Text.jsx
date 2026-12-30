const tones = {
  strong: "text-gray-900 dark:text-gray-100",
  body: "text-gray-700 dark:text-gray-300",
  muted: "text-gray-600 dark:text-gray-400",
};
const sizes = { small: "text-sm", normal: "text-base leading-relaxed", large: "text-lg leading-relaxed" };

// All running text. `written` keeps the line breaks of text that people typed. Use `className` only for spacing.
export default function Text({ as: Tag = "p", tone = "body", size = "normal", written = false, className = "", children, ...props }) {
  return (
    <Tag className={`break-words ${tones[tone]} ${sizes[size]} ${written ? "whitespace-pre-line" : ""} ${className}`} {...props}>
      {children}
    </Tag>
  );
}
