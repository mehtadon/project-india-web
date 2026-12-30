// A small action that looks like a link, such as "It's not in the list".
export default function TextButton({ tone = "ink", className = "", children, ...props }) {
  const color = tone === "danger" ? "text-danger" : "text-ink-text";
  return (
    <button type="button" className={`type-small cursor-pointer font-medium underline decoration-1 underline-offset-[3px] hover:decoration-2 ${color} ${className}`} {...props}>
      {children}
    </button>
  );
}
