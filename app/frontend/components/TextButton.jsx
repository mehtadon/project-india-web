// A small action that looks like a link.
export default function TextButton({ children, ...props }) {
  return (
    <button type="button" className="py-1 text-sm text-gray-600 underline hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100" {...props}>
      {children}
    </button>
  );
}
