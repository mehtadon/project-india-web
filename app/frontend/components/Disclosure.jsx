// Hides something people rarely need behind a line they can open.
export default function Disclosure({ label, children }) {
  return (
    <details>
      <summary className="cursor-pointer py-2 text-sm text-gray-900 underline dark:text-gray-100">{label}</summary>
      <div className="mt-3">{children}</div>
    </details>
  );
}
