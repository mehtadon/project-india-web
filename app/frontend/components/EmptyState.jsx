// Says a whole section has nothing in it yet, with what the reader can do about it.
export default function EmptyState({ action, children }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-lg border border-dashed border-line-strong p-7 text-fg-2">
      <p>{children}</p>
      {action}
    </div>
  );
}
