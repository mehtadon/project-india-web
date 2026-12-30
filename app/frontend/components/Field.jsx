import { useId } from "react";
import { t } from "../lib/i18n";

export const inputClass =
  "block min-h-11 w-full rounded-md border border-gray-400 bg-white px-3 py-2 text-base text-gray-900 placeholder:text-gray-500 dark:border-gray-600 dark:bg-gray-900 dark:text-gray-100 dark:placeholder:text-gray-400";

export function FieldError({ id, children }) {
  return (
    <p id={id} role={children ? "alert" : undefined} className="mt-1 text-sm font-medium text-gray-900 empty:hidden dark:text-gray-100">
      {children}
    </p>
  );
}

// A labelled input. `as` can be "input", "textarea" or "select".
export default function Field({ label, hint, error, optional, as: Input = "input", ...props }) {
  const id = useId();
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;

  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-900 dark:text-gray-100">
        {label}
        {optional && <span className="font-normal text-gray-500 dark:text-gray-400"> ({t("common.optional")})</span>}
      </label>
      <Input id={id} className={inputClass} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...props} />
      {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-gray-500 dark:text-gray-400">{hint}</p>}
      <FieldError id={`${id}-error`}>{error}</FieldError>
    </div>
  );
}
